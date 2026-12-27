#!/usr/bin/env python3
"""Tests for the production Liara source packer."""
from __future__ import annotations

import os
import tarfile
import tempfile
import unittest

import pack_source


class PackSourceTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = os.path.join(self.tmp.name, 'site')
        os.makedirs(os.path.join(self.root, 'assets'))
        os.makedirs(os.path.join(self.root, 'copy'))
        with open(os.path.join(self.root, 'index.html'), 'w', encoding='utf-8') as handle:
            handle.write('<html>home</html>\n')
        payload = b'identical-bytes-for-hardlink\n'
        with open(os.path.join(self.root, 'assets', 'app.js'), 'wb') as handle:
            handle.write(payload)
        with open(os.path.join(self.root, 'copy', 'app.js'), 'wb') as handle:
            handle.write(payload)
        with open(os.path.join(self.root, 'skip-me.png'), 'wb') as handle:
            handle.write(b'not-for-upload')
        with open(os.path.join(self.root, '.liaraignore'), 'w', encoding='utf-8') as handle:
            handle.write('/skip-me.png\n')
        os.symlink('app.js', os.path.join(self.root, 'assets', 'app-link.js'))
        self.archive = os.path.join(self.tmp.name, 'site.tar.gz')

    def tearDown(self):
        self.tmp.cleanup()

    def test_duplicate_files_are_hardlinked_and_extract_identical(self):
        stats = pack_source.pack(self.root, self.archive)
        self.assertEqual(stats['hardlinks'], 1)
        self.assertEqual(stats['symlinks'], 1)

        with tarfile.open(self.archive, 'r:gz') as tar:
            names = {member.name: member for member in tar.getmembers()}
        self.assertIn('assets/app.js', names)
        self.assertIn('copy/app.js', names)
        self.assertTrue(names['copy/app.js'].islnk() or names['assets/app.js'].islnk())
        self.assertNotIn('skip-me.png', names)
        self.assertTrue(names['assets/app-link.js'].issym())

        extract = os.path.join(self.tmp.name, 'extract')
        os.makedirs(extract)
        with tarfile.open(self.archive, 'r:gz') as tar:
            tar.extractall(extract, filter='data')
        with open(os.path.join(extract, 'assets', 'app.js'), 'rb') as handle:
            first = handle.read()
        with open(os.path.join(extract, 'copy', 'app.js'), 'rb') as handle:
            second = handle.read()
        self.assertEqual(first, second)
        self.assertEqual(first, b'identical-bytes-for-hardlink\n')
        self.assertTrue(os.path.islink(os.path.join(extract, 'assets', 'app-link.js')))
        self.assertEqual(os.readlink(os.path.join(extract, 'assets', 'app-link.js')), 'app.js')
        with open(os.path.join(extract, 'index.html'), encoding='utf-8') as handle:
            self.assertEqual(handle.read(), '<html>home</html>\n')
        self.assertFalse(os.path.exists(os.path.join(extract, 'skip-me.png')))


if __name__ == '__main__':
    unittest.main()
