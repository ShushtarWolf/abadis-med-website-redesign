#!/usr/bin/env python3
"""Remove 3M marks from portable suction trolley photos (paye / stand family hub image)."""
from __future__ import annotations

import hashlib
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[3]
OUT_IMG = ROOT / 'site' / 'assets' / 'img' / 'c'
WIDTHS = (480, 640, 900, 1400, 1600)

InpaintBox = tuple[float, float, float, float]
FillBox = tuple[float, float, float, float, float, float]  # box + sample x,y


TARGETS = (
    (
        'https://abadis-med.com/wp-content/uploads/2022/12/11.jpg',
        (
            (0.512, 0.042, 0.648, 0.108),
            (0.438, 0.088, 0.522, 0.145),
            (0.558, 0.168, 0.618, 0.225),
            (0.568, 0.098, 0.652, 0.172),
        ),
        (),
    ),
    (
        'https://abadis-med.com/wp-content/uploads/2022/12/پایه-ترولی.jpg',
        (),
        ((0.405, 0.285, 0.488, 0.395, 0.365, 0.255),),
    ),
)


def _prefix(url: str) -> str:
    return hashlib.sha1(unquote(urlsplit(url).path).encode()).hexdigest()[:12]


def _apply(im_rgb: np.ndarray, inpaint: tuple[InpaintBox, ...], fills: tuple[FillBox, ...]) -> np.ndarray:
    out = im_rgb.copy()
    h, w = out.shape[:2]
    mask = np.zeros((h, w), np.uint8)
    for x0, y0, x1, y1 in inpaint:
        mask[int(y0 * h) : int(y1 * h), int(x0 * w) : int(x1 * w)] = 255
    if mask.any():
        kernel = np.ones((3, 3), np.uint8)
        mask = cv2.dilate(mask, kernel, iterations=1)
        out = cv2.inpaint(out, mask, 4, cv2.INPAINT_TELEA)
    for x0, y0, x1, y1, sx, sy in fills:
        color = out[int(sy * h), int(sx * w)].astype(np.uint8)
        out[int(y0 * h) : int(y1 * h), int(x0 * w) : int(x1 * w)] = color
    return out


def _fix_master(path: Path, inpaint: tuple[InpaintBox, ...], fills: tuple[FillBox, ...]) -> None:
    im_rgb = np.array(Image.open(path).convert('RGB'))
    fixed = _apply(im_rgb, inpaint, fills)
    Image.fromarray(fixed).save(path, 'WEBP', quality=82, method=5)


def _write_variants(prefix: str, master: Path) -> None:
    im = Image.open(master).convert('RGB')
    w, h = im.size
    for maxw in WIDTHS:
        out_im = im.resize((maxw, round(h * maxw / w)), Image.LANCZOS) if w > maxw else im
        out = OUT_IMG / f'{prefix}-{maxw}.webp'
        out_im.save(out, 'WEBP', quality=78 if maxw < 1000 else 82, method=5)


def main() -> int:
    n = 0
    for url, inpaint, fills in TARGETS:
        prefix = _prefix(url)
        master = OUT_IMG / f'{prefix}-1600.webp'
        if not master.exists():
            found = sorted(OUT_IMG.glob(f'{prefix}-*.webp'), key=lambda p: int(p.stem.split('-')[-1]), reverse=True)
            if not found:
                print('missing', prefix, file=sys.stderr)
                continue
            master = found[0]
        _fix_master(master, inpaint, fills)
        _write_variants(prefix, master)
        print('fixed', prefix)
        n += 1
    return 0 if n else 1


if __name__ == '__main__':
    raise SystemExit(main())