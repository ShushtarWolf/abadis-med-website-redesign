#!/usr/bin/env python3
"""Remove phone extension mentions from chatbot knowledge-base strings (FA/EN/AR)."""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

# Order matters: longer / more specific patterns first.
_PATTERNS: list[tuple[re.Pattern[str], str]] = [
    (re.compile(r"\s*\(داخلی\s*[۰-۹0-9]+\s*(?:فروش)?\)", re.I), ""),
    (re.compile(r" است و داخلی فروش [۰-۹0-9]+ است", re.I), " است"),
    (re.compile(r"، فروش داخلی [۰-۹0-9]+،"), "،"),
    (re.compile(r"تماس با فروش، داخلی [۰-۹0-9]+، شماره"), "تماس با فروش، شماره"),
    (re.compile(r"۰۲۱-۹۲۰۰۱۰۱۷ داخلی [۰-۹0-9]+"), "۰۲۱-۹۲۰۰۱۰۱۷"),
    (re.compile(r"۰۲۱۹۲۰۰۱۰۱۷ داخلی [۰-۹0-9]+"), "۰۲۱۹۲۰۰۱۰۱۷"),
    (re.compile(r"\s*\(تحويلة\s*[0-9٠-٩]+\)", re.I), ""),
    (re.compile(r"، التحويلة\s*[0-9٠-٩]+،"), "،"),
    (re.compile(r"، وتحويلة المبيعات\s*[0-9٠-٩]+\."), "."),
    (re.compile(r"، المبيعات التحويلة\s*[0-9٠-٩]+،"), "،"),
    (re.compile(r"\s*\(extension\s*[0-9]+\s*(?:for\s*sales)?\)", re.I), ""),
    (re.compile(r"\s*\(Ext\.\s*[0-9]+\)", re.I), ""),
    (re.compile(r", extension [0-9]+,", re.I), ", "),
    (re.compile(r", and the sales extension is [0-9]+\.?", re.I), "."),
    (re.compile(r"sales extension [0-9]+, ", re.I), ""),
    (re.compile(r" \| Ext\. [0-9]+", re.I), ""),
    (re.compile(r" \| داخلی [0-9]+"), ""),
    (re.compile(r"\n\| داخلی [0-9]+"), ""),
    (re.compile(r"\| داخلي [0-9٠-٩]+"), ""),
    (re.compile(r" · Ext\. [0-9]+", re.I), ""),
]

_EXTRA_REPLACEMENTS = [
    ("داخلی‌ها، ", ""),
    ("داخلی ۱۱ ۱۲ ۳۲ ۲۸۵۴۴ ", ""),
]

_PHONE_FA_OLD = "مرکز تماس و فروش آبادیس ۰۲۱۹۲۰۰۱۰۱۷ است و داخلی فروش ۱۱ است. "
_PHONE_FA_NEW = "مرکز تماس و فروش آبادیس ۰۲۱۹۲۰۰۱۰۱۷ است. "
_PHONE_EN_OLD = "The Abadis call centre and sales number is 02192001017, and the sales extension is 11. "
_PHONE_EN_NEW = "The Abadis call centre and sales number is 02192001017. "
_PHONE_AR_OLD = "رقم مركز الاتصال والمبيعات في آباديس هو ٠٢١٩٢٠٠١٠١٧، وتحويلة المبيعات ١١. "
_PHONE_AR_NEW = "رقم مركز الاتصال والمبيعات في آباديس هو ٠٢١٩٢٠٠١٠١٧. "

_CONTACT_BLURB_FA_OLD = "مرکز تماس ۰۲۱۹۲۰۰۱۰۱۷، فروش داخلی ۱۱، واتس‌اپ"
_CONTACT_BLURB_FA_NEW = "مرکز تماس ۰۲۱۹۲۰۰۱۰۱۷، واتس‌اپ"
_CONTACT_BLURB_EN_OLD = "Call centre 02192001017, sales extension 11, WhatsApp"
_CONTACT_BLURB_EN_NEW = "Call centre 02192001017, WhatsApp"
_CONTACT_BLURB_AR_OLD = "مركز الاتصال 02192001017، المبيعات التحويلة 11، واتساب"
_CONTACT_BLURB_AR_NEW = "مركز الاتصال 02192001017، واتساب"


def strip_extensions(text: str) -> str:
    if not text or not isinstance(text, str):
        return text
    out = text
    out = out.replace(_PHONE_FA_OLD, _PHONE_FA_NEW)
    out = out.replace(_PHONE_EN_OLD, _PHONE_EN_NEW)
    out = out.replace(_PHONE_AR_OLD, _PHONE_AR_NEW)
    out = out.replace(_CONTACT_BLURB_FA_OLD, _CONTACT_BLURB_FA_NEW)
    out = out.replace(_CONTACT_BLURB_EN_OLD, _CONTACT_BLURB_EN_NEW)
    out = out.replace(_CONTACT_BLURB_AR_OLD, _CONTACT_BLURB_AR_NEW)
    for pat, repl in _PATTERNS:
        out = pat.sub(repl, out)
    for old, new in _EXTRA_REPLACEMENTS:
        out = out.replace(old, new)
    out = re.sub(r"  +", " ", out)
    out = re.sub(r" ،", "،", out)
    return out


def walk(obj):
    if isinstance(obj, dict):
        for k, v in obj.items():
            if k == "extensions" and isinstance(v, dict):
                continue
            obj[k] = walk(v)
        return obj
    if isinstance(obj, list):
        return [walk(x) for x in obj]
    if isinstance(obj, str):
        return strip_extensions(obj)
    return obj


def main() -> int:
    paths = [
        ROOT / "site/assets/data/abadis-knowledge-base.json",
    ]
    for path in paths:
        data = json.loads(path.read_text(encoding="utf-8"))
        if isinstance(data.get("company"), dict):
            contact = data["company"].get("contact")
            if isinstance(contact, dict) and isinstance(contact.get("fax"), str):
                contact["fax"] = strip_extensions(contact["fax"])
        data = walk(data)
        path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print("updated", path)

    fb = ROOT / "site/assets/chatbot/kb-fallback.js"
    raw = fb.read_text(encoding="utf-8")
    marker = "window.ABADIS_KB = "
    start = raw.find(marker)
    if start == -1:
        print("kb-fallback: no embedded KB marker", file=sys.stderr)
        return 1
    json_start = start + len(marker)
    json_end = raw.rfind(";\n")
    if json_end < json_start:
        json_end = raw.rfind(";")
    kb = json.loads(raw[json_start:json_end])
    if isinstance(kb.get("company"), dict):
        contact = kb["company"].get("contact")
        if isinstance(contact, dict) and isinstance(contact.get("fax"), str):
            contact["fax"] = strip_extensions(contact["fax"])
    kb = walk(kb)
    fb.write_text(
        raw[:json_start] + json.dumps(kb, ensure_ascii=False, indent=2) + raw[json_end:],
        encoding="utf-8",
    )
    print("updated", fb)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())