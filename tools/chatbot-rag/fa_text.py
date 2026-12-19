"""Persian/Arabic/English text normalisation shared by the RAG corpus builder.

Display text keeps the author's wording. Index text (text_norm) is folded so that
ی/ي/ى, ک/ك, ZWNJ, Arabic-Indic and Persian digits, tatweel and harakat do not
split the same word into different tokens. Mirrors (and extends) normWord() in
site/assets/chatbot/chatbot.js.
"""
import re
import unicodedata

_ZWNJ = '\u200c'
_HARAKAT = re.compile('[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed]')
_DIGITS = {ord(c): str(i) for i, c in enumerate('۰۱۲۳۴۵۶۷۸۹')}
_DIGITS.update({ord(c): str(i) for i, c in enumerate('٠١٢٣٤٥٦٧٨٩')})
_LETTERS = {
    ord('ي'): 'ی', ord('ى'): 'ی', ord('ئ'): 'ی', ord('ك'): 'ک', ord('ة'): 'ه', ord('ۀ'): 'ه',
    ord('أ'): 'ا', ord('إ'): 'ا', ord('ٱ'): 'ا', ord('ؤ'): 'و', ord('\u0640'): None,
}
_WS = re.compile(r'\s+')


def fold(text: str) -> str:
    """Fold for indexing/matching only. Never show this to a visitor."""
    t = unicodedata.normalize('NFKC', text or '')
    t = t.replace(_ZWNJ, ' ').replace('\u200f', '').replace('\u200e', '')
    t = _HARAKAT.sub('', t)
    t = t.translate(_DIGITS).translate(_LETTERS)
    t = t.lower()
    return _WS.sub(' ', t).strip()


def clean_display(text: str) -> str:
    """Light clean for display: unify ی/ک and digits-agnostic whitespace, keep ZWNJ."""
    t = unicodedata.normalize('NFKC', text or '')
    t = t.replace('ي', 'ی').replace('ك', 'ک').replace('\u0640', '')
    t = re.sub(r'[ \t\u00a0]+', ' ', t)
    t = re.sub(r'\n{3,}', '\n\n', t)
    return t.strip()


def detect_lang(url_path: str) -> str:
    if url_path.startswith('/en/') or url_path == '/en':
        return 'en'
    if url_path.startswith('/arabic/') or url_path.startswith('/ar/'):
        return 'ar'
    return 'fa'
