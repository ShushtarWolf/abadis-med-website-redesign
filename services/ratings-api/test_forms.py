"""Form delivery against a local SMTP sink. Ratings routes stay independent."""
import os
import socket
import threading
import time
import unittest
from email import message_from_bytes
from email.policy import default as email_policy

os.environ.setdefault('DATABASE_URL', 'postgresql:///ratings_test')
os.environ.setdefault('IP_HASH_SECRET', 'test-secret-not-a-real-key')
os.environ.setdefault('ALLOWED_ORIGINS', 'https://abadis-med.com')
os.environ.setdefault('RATE_PER_MIN', '10')
os.environ.setdefault('TRUSTED_PROXY_HOPS', '1')

import app as api
import forms

ORIGIN = 'https://abadis-med.com'


class SinkSMTP:
    def __init__(self):
        self.messages = []
        self._sock = socket.socket()
        self._sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        self._sock.bind(('127.0.0.1', 0))
        self._sock.listen(5)
        self.port = self._sock.getsockname()[1]
        self._stop = False
        self.delay = 0
        self.fail = False
        self._thread = threading.Thread(target=self._serve, daemon=True)
        self._thread.start()

    def close(self):
        self._stop = True
        try:
            socket.create_connection(('127.0.0.1', self.port), 0.2).close()
        except OSError:
            pass
        self._sock.close()

    def _serve(self):
        while not self._stop:
            try:
                conn, _ = self._sock.accept()
            except OSError:
                return
            threading.Thread(target=self._session, args=(conn,), daemon=True).start()

    def _session(self, conn):
        conn.settimeout(5)
        buf = b''
        data_mode = False
        chunks = []
        try:
            conn.sendall(b'220 sink.local ESMTP\r\n')
            while True:
                piece = conn.recv(4096)
                if not piece:
                    break
                buf += piece
                while True:
                    if data_mode:
                        if b'\r\n.\r\n' in buf:
                            raw, buf = buf.split(b'\r\n.\r\n', 1)
                            chunks.append(raw)
                            data_mode = False
                            if self.delay:
                                time.sleep(self.delay)
                            if self.fail:
                                conn.sendall(b'451 sink failure\r\n')
                            else:
                                self.messages.append(b''.join(chunks).replace(b'\r\n..', b'\r\n'))
                                conn.sendall(b'250 OK\r\n')
                            chunks = []
                        else:
                            break
                    else:
                        if b'\r\n' not in buf:
                            break
                        line, buf = buf.split(b'\r\n', 1)
                        cmd = line.decode('utf-8', 'replace').upper()
                        if cmd.startswith('EHLO') or cmd.startswith('HELO'):
                            conn.sendall(b'250-sink.local\r\n250 OK\r\n')
                        elif cmd.startswith('MAIL') or cmd.startswith('RCPT'):
                            conn.sendall(b'250 OK\r\n')
                        elif cmd.startswith('DATA'):
                            data_mode = True
                            conn.sendall(b'354 End data\r\n')
                        elif cmd.startswith('QUIT'):
                            conn.sendall(b'221 bye\r\n')
                            return
                        elif cmd.startswith('RSET') or cmd.startswith('NOOP'):
                            conn.sendall(b'250 OK\r\n')
                        else:
                            conn.sendall(b'250 OK\r\n')
        except OSError:
            return
        finally:
            try:
                conn.close()
            except OSError:
                pass


class FormApiTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.sink = SinkSMTP()

    @classmethod
    def tearDownClass(cls):
        cls.sink.close()

    def setUp(self):
        forms.reset_limits()
        self.sink.messages.clear()
        self.sink.delay = 0
        self.sink.fail = False
        os.environ['FORM_SMTP_HOST'] = '127.0.0.1'
        os.environ['FORM_SMTP_PORT'] = str(self.sink.port)
        os.environ['FORM_SMTP_TLS'] = 'none'
        os.environ['FORM_SMTP_USER'] = ''
        os.environ['FORM_MAIL_FROM'] = 'forms@abadis-med.com'
        os.environ['FORM_MAIL_TO'] = 'forms@abadis-med.com'
        os.environ['FORM_ALLOWED_ORIGINS'] = ORIGIN + ',https://www.abadis-med.com'
        os.environ['FORM_RATE_PER_MIN'] = '5'
        os.environ['FORM_RATE_GLOBAL_PER_MIN'] = '30'
        os.environ['FORM_MAX_BYTES'] = '262144'
        os.environ['FORM_MAX_ATTACH_BYTES'] = '1024'
        os.environ['TRUSTED_PROXY_HOPS'] = '1'
        self.client = api.app.test_client()

    def post(self, data, origin=ORIGIN, ip='203.0.113.10'):
        return self.client.post(
            '/forms/submit',
            data=data,
            headers={'Origin': origin, 'X-Forwarded-For': ip},
        )

    def parsed(self, index=0):
        return message_from_bytes(self.sink.messages[index], policy=email_policy)

    def test_contact_fa_delivers_persian_and_reply_to(self):
        rv = self.post({
            'form_name': 'contact',
            'lang': 'fa',
            'name': 'علی رضایی',
            'org': 'بیمارستان نمونه',
            'phone': '02192001017',
            'topic': 'استعلام قیمت',
            'msg': 'لطفاً قیمت کیسه ساکشن را بفرستید.',
            'email': 'visitor@example.com',
            'to': 'attacker@example.com',
        })
        self.assertEqual(rv.status_code, 200)
        self.assertEqual(rv.get_json(), {'ok': True})
        self.assertEqual(len(self.sink.messages), 1)
        msg = self.parsed()
        self.assertEqual(msg['To'], 'forms@abadis-med.com')
        self.assertEqual(msg['From'], 'forms@abadis-med.com')
        self.assertEqual(msg['Reply-To'], 'visitor@example.com')
        self.assertIn('contact', msg['Subject'])
        self.assertIn('FA', msg['Subject'])
        body = msg.get_content()
        self.assertIn('علی رضایی', body)
        self.assertIn('لطفاً قیمت کیسه ساکشن را بفرستید.', body)
        self.assertNotIn('attacker@example.com', msg['To'])

    def test_all_form_kinds_and_languages(self):
        samples = [
            ('contact', 'fa', {'name': 'مینا', 'phone': '09120000000', 'msg': 'سلام'}),
            ('contact', 'en', {'name': 'Mina', 'phone': '09120000000', 'msg': 'Hello'}),
            ('contact', 'ar', {'name': 'منى', 'phone': '09120000000', 'msg': 'مرحبا'}),
            ('careers', 'fa', {'نام': 'مینا', 'email': 'mina@example.com'}),
            ('careers', 'en', {'نام': 'Mina', 'email': 'mina@example.com', 'وضعیت نظام وظیفه': ''}),
            ('careers', 'ar', {'نام': 'منى', 'email': 'mina@example.com'}),
            ('export', 'fa', {'name': 'مینا', 'email': 'export@example.com', 'company': 'Co'}),
            ('export', 'en', {'name': 'Mina', 'email': 'export@example.com', 'company': 'Co'}),
            ('export', 'ar', {'name': 'منى', 'email': 'export@example.com', 'company': 'Co'}),
            ('solution', 'fa', {'person': 'مینا', 'phone': '0912', 'center': 'مرکز'}),
            ('solution', 'en', {'person': 'Mina', 'phone': '0912', 'center': 'Centre'}),
            ('solution', 'ar', {'person': 'منى', 'phone': '0912', 'center': 'مركز'}),
        ]
        for i, (kind, lang, extra) in enumerate(samples):
            payload = {'form_name': kind, 'lang': lang, **extra}
            rv = self.post(payload, ip=f'203.0.113.{20 + i}')
            self.assertEqual(rv.status_code, 200, (kind, lang, rv.get_json()))
        self.assertEqual(len(self.sink.messages), 12)
        subjects = [self.parsed(i)['Subject'] for i in range(12)]
        self.assertTrue(any('careers' in s and 'EN' in s for s in subjects))
        self.assertTrue(any('export' in s and 'AR' in s for s in subjects))
        self.assertTrue(any('solution' in s and 'FA' in s for s in subjects))

    def test_honeypot_sends_nothing(self):
        rv = self.post({
            'form_name': 'contact',
            'lang': 'en',
            'name': 'Bot',
            'phone': '1',
            '_gotcha': 'http://spam.example',
        })
        self.assertEqual(rv.status_code, 200)
        self.assertEqual(self.sink.messages, [])

    def test_rejects_bad_origin_unknown_form_and_injection(self):
        bad = self.post({'form_name': 'contact', 'name': 'A', 'phone': '1'}, origin='https://evil.example')
        self.assertEqual(bad.status_code, 403)
        unknown = self.post({'form_name': 'newsletter', 'name': 'A'})
        self.assertEqual(unknown.status_code, 400)
        injected = self.post({
            'form_name': 'contact',
            'lang': 'en',
            'name': 'A',
            'phone': '1',
            'email': 'ok@example.com\nBcc: stolen@example.com',
        })
        self.assertEqual(injected.status_code, 200)
        msg = self.parsed()
        self.assertIsNone(msg['Reply-To'])
        self.assertNotIn('Bcc', msg.keys())
        self.assertEqual(msg['To'], 'forms@abadis-med.com')

    def test_rate_limit_per_ip(self):
        os.environ['FORM_RATE_PER_MIN'] = '2'
        forms.reset_limits()
        payload = {'form_name': 'contact', 'lang': 'en', 'name': 'A', 'phone': '1'}
        self.assertEqual(self.post(payload, ip='203.0.113.80').status_code, 200)
        self.assertEqual(self.post(payload, ip='203.0.113.80').status_code, 200)
        blocked = self.post(payload, ip='203.0.113.80')
        self.assertEqual(blocked.status_code, 429)
        self.assertEqual(blocked.headers['Retry-After'], '60')
        other = self.post(payload, ip='203.0.113.81')
        self.assertEqual(other.status_code, 200)

    def test_missing_smtp_does_not_break_health_shape(self):
        os.environ.pop('FORM_SMTP_HOST', None)
        rv = self.post({'form_name': 'contact', 'lang': 'en', 'name': 'A', 'phone': '1'})
        self.assertEqual(rv.status_code, 503)
        self.assertEqual(self.sink.messages, [])
        health = self.client.get('/health')
        self.assertIn(health.status_code, (200, 503))
        self.assertIn('ok', health.get_json())

    def test_smtp_failure_returns_502(self):
        self.sink.fail = True
        rv = self.post({'form_name': 'contact', 'lang': 'fa', 'name': 'آزمایش', 'phone': '1'})
        self.assertEqual(rv.status_code, 502)
        self.assertEqual(self.sink.messages, [])

    def test_slow_smtp_does_not_block_vote_validation(self):
        self.sink.delay = 1.2
        started = {}

        def send():
            started['form'] = self.post({
                'form_name': 'contact', 'lang': 'en', 'name': 'Slow', 'phone': '1',
            }, ip='203.0.113.90')

        worker = threading.Thread(target=send)
        worker.start()
        time.sleep(0.2)
        vote = self.client.post(
            '/vote',
            json={'url': 'no-such', 'stars': 9},
            headers={'Origin': ORIGIN, 'X-Forwarded-For': '203.0.113.91'},
        )
        worker.join(5)
        self.assertEqual(vote.status_code, 400)
        self.assertEqual(started['form'].status_code, 200)

    def test_attachment_cap(self):
        from io import BytesIO
        rv = self.client.post(
            '/forms/submit',
            data={
                'form_name': 'contact',
                'lang': 'en',
                'name': 'A',
                'phone': '1',
                'file': (BytesIO(b'x' * 2048), 'note.txt'),
            },
            headers={'Origin': ORIGIN, 'X-Forwarded-For': '203.0.113.40'},
        )
        self.assertEqual(rv.status_code, 413)
        self.assertEqual(self.sink.messages, [])

    def test_smtp_mode_from_port_and_env(self):
        os.environ['FORM_SMTP_TLS'] = 'ssl'
        self.assertEqual(forms.smtp_mode(), 'ssl')
        os.environ['FORM_SMTP_TLS'] = 'starttls'
        self.assertEqual(forms.smtp_mode(), 'starttls')
        os.environ['FORM_SMTP_TLS'] = ''
        os.environ['FORM_SMTP_PORT'] = '465'
        self.assertEqual(forms.smtp_mode(), 'ssl')
        os.environ['FORM_SMTP_PORT'] = '587'
        self.assertEqual(forms.smtp_mode(), 'starttls')


if __name__ == '__main__':
    unittest.main()
