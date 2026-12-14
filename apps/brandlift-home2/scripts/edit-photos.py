"""Crop, grade and shape-mask the site photos.

Usage: python3 scripts/edit-photos.py <workdir>
Reads <workdir>/src/<name>.jpg (Unsplash downloads, see photo-sources.txt) and writes
<workdir>/out/<slot>.webp at 2x display size plus out/sizes.json; copy out/*.webp to public/img.
"""
import json
import os
import sys

from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, ImageOps

D = os.path.join(sys.argv[1] if len(sys.argv) > 1 else "photo-work", "")

# slot: (source, out_w, out_h, focal_x, focal_y, zoom, shape)
# zoom 1 = largest crop of that aspect that fits; >1 = tighter around the focal point.
# shape: "circle" | ("round", radius_px) | "rect" | "duotone"
SLOTS = {
    "hero-main": ("hero_main", 1040, 1144, 0.56, 0.5, 1.0, ("round", 56)),
    "hero-inset": ("hero_b", 360, 360, 0.64, 0.42, 1.8, "circle"),
    "avatar-1": ("av_m1", 120, 120, 0.5, 0.36, 1.15, "circle"),
    "avatar-2": ("av_w1", 120, 120, 0.5, 0.33, 1.15, "circle"),
    "avatar-3": ("av_m2", 120, 120, 0.5, 0.36, 1.15, "circle"),
    "avatar-4": ("av_w2", 120, 120, 0.45, 0.36, 1.1, "circle"),
    "svc-branding": ("brand_a", 1200, 675, 0.55, 0.5, 1.05, ("round", 36)),
    "svc-web": ("web_a", 1000, 625, 0.62, 0.5, 1.0, ("round", 36)),
    "svc-social": ("soc_a", 800, 1000, 0.6, 0.5, 1.0, ("round", 36)),
    "ind-ecommerce": ("ind_ecom", 600, 800, 0.5, 0.55, 1.0, ("round", 40)),
    "ind-saas": ("ind_saas", 600, 800, 0.5, 0.55, 1.0, ("round", 40)),
    "ind-healthcare": ("ind_health", 600, 800, 0.5, 0.45, 1.0, ("round", 40)),
    "ind-real-estate": ("ind_estate2", 600, 800, 0.5, 0.5, 1.0, ("round", 40)),
    "ind-hospitality": ("ind_hotel", 600, 800, 0.5, 0.55, 1.0, ("round", 40)),
    "ind-food": ("ind_food", 600, 800, 0.5, 0.5, 1.0, ("round", 40)),
    "ind-fitness": ("ind_fit", 600, 800, 0.5, 0.45, 1.0, ("round", 40)),
    "ind-startups": ("ind_start", 600, 800, 0.5, 0.55, 1.0, ("round", 40)),
    "step-discovery": ("pr_disc", 240, 240, 0.5, 0.45, 1.2, "circle"),
    "step-strategy": ("pr_strat", 240, 240, 0.72, 0.45, 1.25, "circle"),
    "step-build": ("pr_build", 240, 240, 0.6, 0.55, 1.2, "circle"),
    "step-launch": ("pr_launch", 240, 240, 0.45, 0.45, 1.15, "circle"),
    "difference": ("diff_b", 760, 950, 0.6, 0.5, 1.0, ("round", 48)),
    "cta-bg": ("cta_a", 1600, 1000, 0.5, 0.5, 1.0, "duotone"),
    # inner pages
    "pg-about": ("about_team", 1040, 1200, 0.45, 0.5, 1.0, ("arch", 48)),
    "pg-branding": ("brand_a", 1040, 1200, 0.5, 0.5, 1.0, ("round", 48)),
    "pg-web": ("web_a", 1040, 1200, 0.62, 0.5, 1.0, ("round", 48)),
    "pg-automations": ("pr_build", 1040, 1200, 0.55, 0.5, 1.0, ("round", 48)),
    "pg-geo": ("geo_phone", 1040, 1200, 0.52, 0.5, 1.0, ("round", 48)),
    "pg-social": ("soc_a", 1040, 1200, 0.6, 0.5, 1.0, ("round", 48)),
    "pg-process": ("meet_laptops", 1040, 1200, 0.55, 0.5, 1.0, ("arch", 48)),
    "pg-contact": ("support", 1040, 1200, 0.72, 0.45, 1.0, ("arch", 48)),
    "pg-audit": ("audit", 1040, 1200, 0.5, 0.45, 1.0, ("round", 48)),
    "pg-services": ("about_story", 1200, 800, 0.5, 0.5, 1.0, ("round", 48)),
    "about-story": ("about_story", 1120, 840, 0.45, 0.5, 1.0, ("round", 40)),
    "case-ecommerce": ("ind_ecom", 1120, 760, 0.5, 0.5, 1.0, ("round", 36)),
    "case-coaching": ("coach", 800, 500, 0.55, 0.45, 1.0, ("round", 28)),
    "case-saas": ("ind_saas", 800, 500, 0.5, 0.45, 1.0, ("round", 28)),
    "case-restaurant": ("ind_food", 800, 500, 0.5, 0.55, 1.0, ("round", 28)),
    "case-consulting": ("consult", 800, 500, 0.5, 0.5, 1.0, ("round", 28)),
}


def crop_focal(im, out_w, out_h, fx, fy, zoom):
    w, h = im.size
    target = out_w / out_h
    cw, ch = (w, w / target) if w / h < target else (h * target, h)
    cw, ch = cw / zoom, ch / zoom
    left = min(max(fx * w - cw / 2, 0), w - cw)
    top = min(max(fy * h - ch / 2, 0), h - ch)
    return im.crop((round(left), round(top), round(left + cw), round(top + ch))).resize(
        (out_w, out_h), Image.LANCZOS
    )


def grade(im):
    """House look: gentle contrast, slightly cooler highlights, violet-leaning shadows."""
    im = ImageEnhance.Contrast(im).enhance(1.06)
    im = ImageEnhance.Color(im).enhance(1.04)
    shadow = Image.new("RGB", im.size, (59, 31, 142))
    lum = ImageOps.invert(im.convert("L")).point(lambda v: int(v * 0.10))
    im = Image.composite(shadow, im, lum)
    return im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))


def duotone(im):
    g = ImageOps.autocontrast(im.convert("L"), cutoff=1)
    return ImageOps.colorize(g, black=(22, 14, 64), mid=(83, 49, 201), white=(196, 181, 253), midpoint=110)


def shape_mask(size, shape):
    scale = 4
    w, h = size
    m = Image.new("L", (w * scale, h * scale), 0)
    d = ImageDraw.Draw(m)
    if shape == "circle":
        d.ellipse((0, 0, w * scale - 1, h * scale - 1), fill=255)
    elif shape[0] == "arch":
        r = shape[1] * scale
        d.ellipse((0, 0, w * scale - 1, w * scale - 1), fill=255)
        d.rounded_rectangle((0, w * scale // 2, w * scale - 1, h * scale - 1), radius=r, fill=255)
    else:
        d.rounded_rectangle((0, 0, w * scale - 1, h * scale - 1), radius=shape[1] * scale, fill=255)
    return m.resize(size, Image.LANCZOS)


def build(slot):
    src, ow, oh, fx, fy, zoom, shape = SLOTS[slot]
    im = Image.open(D + "src/" + src + ".jpg").convert("RGB")
    im = crop_focal(im, ow, oh, fx, fy, zoom)
    if shape == "duotone":
        duotone(im).save(D + f"out/{slot}.webp", quality=78, method=6)
        return
    im = grade(im)
    if shape == "rect":
        im.save(D + f"out/{slot}.webp", quality=82, method=6)
        return
    rgba = im.convert("RGBA")
    rgba.putalpha(ImageChops.multiply(rgba.getchannel("A"), shape_mask(im.size, shape)))
    rgba.save(D + f"out/{slot}.webp", quality=84, method=6)


if __name__ == "__main__":
    for s in sys.argv[1:] or SLOTS:
        build(s)
    json.dump({k: [v[1] // 2, v[2] // 2] for k, v in SLOTS.items()}, open(D + "out/sizes.json", "w"))
