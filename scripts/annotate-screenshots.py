#!/usr/bin/env python3
from __future__ import annotations

import argparse
import os
from dataclasses import dataclass
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps


ORANGE = (255, 102, 0, 255)  # #FF6600
ORANGE_FILL = (255, 102, 0, 36)
WHITE = (255, 255, 255, 255)
LIGHT_GRAY = (245, 246, 248, 255)
MID_GRAY = (200, 205, 210, 255)
DARK = (25, 29, 33, 255)


def open_rgba(path: Path) -> Image.Image:
    with Image.open(path) as im:
        im = ImageOps.exif_transpose(im)
        return im.convert("RGBA")


def load_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        "/System/Library/Fonts/Supplemental/Arial.ttf",
    ]
    for fp in candidates:
        if os.path.exists(fp):
            return ImageFont.truetype(fp, size=size)
    return ImageFont.load_default()


def rounded_rect(
    draw: ImageDraw.ImageDraw,
    bbox: tuple[int, int, int, int],
    *,
    radius: int = 36,
    outline=ORANGE,
    width: int = 12,
    fill=None,
) -> None:
    draw.rounded_rectangle(bbox, radius=radius, outline=outline, width=width, fill=fill)


def ellipse(
    draw: ImageDraw.ImageDraw,
    bbox: tuple[int, int, int, int],
    *,
    outline=ORANGE,
    width: int = 12,
    fill=None,
) -> None:
    draw.ellipse(bbox, outline=outline, width=width, fill=fill)


def redact_region(
    im: Image.Image,
    bbox: tuple[int, int, int, int],
    *,
    label: str = "EXAMPLE",
) -> Image.Image:
    overlay = Image.new("RGBA", im.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    d.rounded_rectangle(
        bbox,
        radius=22,
        fill=WHITE,
        outline=MID_GRAY,
        width=4,
    )

    if label:
        font = load_font(64)
        tb = d.textbbox((0, 0), label, font=font)
        text_w = tb[2] - tb[0]
        text_h = tb[3] - tb[1]
        x = bbox[0] + (bbox[2] - bbox[0] - text_w) // 2 - tb[0]
        y = bbox[1] + (bbox[3] - bbox[1] - text_h) // 2 - tb[1]
        d.text((x, y), label, font=font, fill=DARK)

    return Image.alpha_composite(im, overlay)


@dataclass(frozen=True)
class Callout:
    bbox: tuple[int, int, int, int]
    kind: str = "rounded"  # rounded|ellipse


def add_callouts(im: Image.Image, callouts: list[Callout]) -> Image.Image:
    overlay = Image.new("RGBA", im.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    for c in callouts:
        if c.kind == "ellipse":
            ellipse(d, c.bbox, outline=ORANGE, width=12, fill=ORANGE_FILL)
        else:
            rounded_rect(d, c.bbox, outline=ORANGE, width=12, fill=ORANGE_FILL)
    return Image.alpha_composite(im, overlay)


def annotate(
    input_path: Path,
    output_path: Path,
    *,
    callouts: list[Callout] | None = None,
    redactions: list[tuple[tuple[int, int, int, int], str]] | None = None,
) -> None:
    im = open_rgba(input_path)
    if redactions:
        for bbox, label in redactions:
            im = redact_region(im, bbox, label=label)
    if callouts:
        im = add_callouts(im, callouts)
    output_path.parent.mkdir(parents=True, exist_ok=True)
    im.save(output_path, format="PNG", optimize=True)


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Create public-docs-friendly screenshot callouts (no internal features)."
    )
    parser.add_argument(
        "--root",
        default=str(Path(__file__).resolve().parents[2]),
        help="Monorepo root (defaults to two levels above docs-site/)",
    )
    args = parser.parse_args()

    root = Path(args.root).resolve()
    in_dir = root / "marketing-assets" / "product-photos" / "ios"
    out_dir = in_dir / "annotated"

    specs = [
        (
            "06-create-event.png",
            "06-create-event-callout.png",
            [Callout((1010, 330, 1145, 465), kind="ellipse")],
            None,
        ),
        (
            "07-invite-members.png",
            "07-invite-members-callout.png",
            [
                Callout((250, 1250, 930, 1490)),
                Callout((235, 1500, 585, 1670)),
                Callout((600, 1500, 950, 1670)),
            ],
            [((360, 1330, 820, 1460), "YOUR CODE")],
        ),
        (
            "08-calendar-connections.png",
            "08-calendar-connections-callout.png",
            [Callout((210, 1245, 970, 1385))],
            None,
        ),
        (
            "09-groceries-lists.png",
            "09-groceries-lists-callout.png",
            [Callout((690, 205, 850, 365), kind="ellipse")],
            None,
        ),
        (
            "10-shop-mode.png",
            "10-shop-mode-callout.png",
            [
                Callout((30, 330, 1140, 430)),
                Callout((60, 530, 180, 660), kind="ellipse"),
            ],
            None,
        ),
        (
            "14-grocery-list-detail.png",
            "14-grocery-list-detail-callout.png",
            [
                Callout((40, 360, 1130, 425)),
                Callout((930, 2040, 1140, 2250), kind="ellipse"),
            ],
            None,
        ),
    ]

    for in_name, out_name, callouts, redactions in specs:
        src = in_dir / in_name
        dest = out_dir / out_name
        if not src.exists():
            raise SystemExit(f"Missing input screenshot: {src}")
        annotate(src, dest, callouts=callouts, redactions=redactions)

    print(f"✅ Wrote annotated screenshots to {out_dir}")


if __name__ == "__main__":
    main()
