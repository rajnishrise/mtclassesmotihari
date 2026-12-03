"""Makes the share picture (1200 x 630) for each blog post: assets/img/blog/<slug>.jpg.

WhatsApp, Facebook and Google show this picture when a post link is shared.
Run from the website folder after adding a post to data/blog.js:

    python3 tools/blog-cover.py          # makes pictures that are missing
    python3 tools/blog-cover.py --all    # remakes every picture

Needs Python 3 with Pillow (pip install pillow) and Node.js (to read data/blog.js).
Uses the Poppins font (Latin + Devanagari) if it is installed; set MT_FONT_DIR to the folder
that has Poppins-Bold.ttf and Poppins-Medium.ttf if it is somewhere else.
If a post has no picture, tools/seo.mjs falls back to the logo, so this step is optional.
"""
import json
import os
import subprocess
import sys

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.join(ROOT, "assets", "img", "blog")
W, H = 1200, 630
GOLD, GOLD2, INK = (245, 179, 1), (255, 215, 102), (27, 21, 0)
FONT_DIRS = [os.environ.get("MT_FONT_DIR", ""), "/usr/share/fonts/truetype/google-fonts",
             os.path.expanduser("~/.fonts"), os.path.expanduser("~/Library/Fonts"),
             "/Library/Fonts", "C:/Windows/Fonts"]


def load_blog():
    js = ("const vm=require('vm'),fs=require('fs');const w={};"
          "vm.runInNewContext(fs.readFileSync(process.argv[1],'utf8'),{window:w});"
          "process.stdout.write(JSON.stringify(w.MT_BLOG));")
    raw = subprocess.check_output(["node", "-e", js, os.path.join(ROOT, "data", "blog.js")])
    return json.loads(raw)


def font(weight, size):
    for d in FONT_DIRS:
        p = os.path.join(d, f"Poppins-{weight}.ttf")
        if d and os.path.exists(p):
            try:
                return ImageFont.truetype(p, size, layout_engine=ImageFont.Layout.RAQM)
            except Exception:
                return ImageFont.truetype(p, size)
    sys.exit("Poppins font not found. Set MT_FONT_DIR to the folder with Poppins-Bold.ttf.")


def hex2rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def background(a, b):
    # diagonal gradient from colour a (top-left) to colour b (bottom-right)
    across = Image.linear_gradient("L").rotate(90).resize((W, H))
    down = Image.linear_gradient("L").resize((W, H))
    t = ImageChops.add(across, down, scale=2.0)
    img = Image.composite(Image.new("RGB", (W, H), b), Image.new("RGB", (W, H), a), t)
    # gold glow in the top-right corner
    r = int(0.55 * W)
    glow = ImageChops.invert(Image.radial_gradient("L")).resize((2 * r, 2 * r)).point(lambda v: int(v * 0.30))
    mask = Image.new("L", (W, H), 0)
    mask.paste(glow, (W - r, -r))
    base = Image.composite(Image.new("RGB", (W, H), GOLD), img, mask).convert("RGBA")
    over = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    g = ImageDraw.Draw(over)
    for gx in range(0, W, 60):
        g.line([(gx, 0), (gx, H)], fill=(255, 255, 255, 13))
    for gy in range(0, H, 60):
        g.line([(0, gy), (W, gy)], fill=(255, 255, 255, 13))
    g.ellipse([int(0.9 * W) - 380, int(1.15 * H) - 380, int(0.9 * W) + 380, int(1.15 * H) + 380], fill=(255, 255, 255, 26))
    g.rectangle([0, 0, 18, H], fill=GOLD + (255,))
    return Image.alpha_composite(base, over)


def wrap(draw, text, fnt, width):
    words, lines, cur = text.split(), [], ""
    for w in words:
        test = (cur + " " + w).strip()
        if draw.textlength(test, font=fnt) <= width or not cur:
            cur = test
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def class_label(classes, hindi=False):
    if len(classes) >= 3:
        return "कक्षा 8–10" if hindi else "Classes 8–10"
    word = "कक्षा" if hindi else "Class"
    return word + " " + " & ".join(str(c) for c in classes)


def make(post, cats):
    cat = cats[post["cat"]]
    hindi = post.get("lang") == "hi"
    img = background(hex2rgb(cat["a"]), hex2rgb(cat["b"]))
    d = ImageDraw.Draw(img)

    # category pill
    label = post.get("coverLabel") or f"{cat['short']}  ·  {class_label(post['classes'], hindi)}"
    if not hindi:
        label = label.upper()
    pf = font("Bold", 27)
    tw = d.textlength(label, font=pf)
    d.rounded_rectangle([60, 52, 60 + tw + 48, 52 + 56], radius=28, fill=GOLD)
    d.text((60 + 24, 52 + 28), label, font=pf, fill=INK, anchor="lm")

    # logo
    logo_path = os.path.join(ROOT, "assets", "img", "logo-512.png")
    if os.path.exists(logo_path):
        logo = Image.open(logo_path).convert("RGBA").resize((124, 124), Image.LANCZOS)
        disc = Image.new("RGBA", (140, 140), (0, 0, 0, 0))
        ImageDraw.Draw(disc).ellipse([0, 0, 139, 139], fill=(255, 255, 255, 255))
        mask = Image.new("L", (124, 124), 0)
        ImageDraw.Draw(mask).ellipse([0, 0, 123, 123], fill=255)
        disc.paste(logo, (8, 8), mask)
        shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ImageDraw.Draw(shadow).ellipse([W - 60 - 140 + 4, 34 + 8, W - 60 + 4, 34 + 148], fill=(0, 0, 0, 90))
        img = Image.alpha_composite(img, shadow.filter(ImageFilter.GaussianBlur(8)))
        img.alpha_composite(disc, (W - 60 - 140, 34))
        d = ImageDraw.Draw(img)

    # title: biggest size that fits in 4 lines
    title = post.get("coverTitle") or post["title"]
    for size in range(70, 38, -2):
        tf = font("Bold", size)
        lines = wrap(d, title, tf, 1040)
        if len(lines) <= 4:
            break
    lh = int(size * (1.42 if hindi else 1.2))
    top, bottom = 150, 520
    y0 = top + max(0, ((bottom - top) - lh * len(lines)) // 2)
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    for i, ln in enumerate(lines):
        sd.text((60, y0 + i * lh + 4), ln, font=tf, fill=(0, 0, 0, 120))
    img = Image.alpha_composite(img, shadow.filter(ImageFilter.GaussianBlur(6)))
    d = ImageDraw.Draw(img)
    for i, ln in enumerate(lines):
        d.text((60, y0 + i * lh), ln, font=tf, fill=(255, 255, 255))

    # footer
    ff = font("Medium", 27)
    d.text((60, 572), "MT Classes Blog  ·  mtclassesmotihari.com", font=ff, fill=(219, 229, 255), anchor="lm")
    d.text((W - 60, 572), "मज़बूत नींव, बेहतर परिणाम", font=ff, fill=GOLD2, anchor="rm")

    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, post["slug"] + ".jpg")
    img.convert("RGB").save(path, "JPEG", quality=86, optimize=True, progressive=True)
    return path


def main():
    blog = load_blog()
    cats = {c["id"]: c for c in blog["categories"]}
    remake = "--all" in sys.argv
    made = 0
    for p in blog["posts"]:
        path = os.path.join(OUT, p["slug"] + ".jpg")
        if remake or not os.path.exists(path):
            make(p, cats)
            made += 1
            print("made", os.path.relpath(path, ROOT))
    print(f"{made} picture(s) made, {len(blog['posts']) - made} already there.")


if __name__ == "__main__":
    main()
