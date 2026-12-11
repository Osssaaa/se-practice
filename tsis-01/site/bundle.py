"""Build a single-file upload from the canonical site sources."""
import argparse
from base64 import b64encode
from hashlib import sha256
from pathlib import Path

SITE = Path(__file__).resolve().parent


def source_hash(content):
    return "'sha256-" + b64encode(sha256(content.encode("utf-8")).digest()).decode("ascii") + "'"


def build():
    html = (SITE / "index.html").read_text(encoding="utf-8")
    css = (SITE / "style.css").read_text(encoding="utf-8")
    js = "\n".join((SITE / name).read_text(encoding="utf-8") for name in ("locales.js", "app.js"))
    html = html.replace("script-src 'self'; style-src 'self'", f"script-src {source_hash(js)}; style-src {source_hash(css)}")
    html = html.replace('<link rel="stylesheet" href="style.css">', f"<style>{css}</style>")
    lines = ('<script src="locales.js" defer></script>\n', '<script src="app.js" defer></script>\n')
    for line in lines:
        html = html.replace(line, "", 1)
    return html.replace("</body>", f"<script>{js}</script>\n</body>", 1)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    if args.output.resolve() == SITE / "index.html":
        parser.error("Choose a location outside the source entry page.")
    args.output.write_text(build(), encoding="utf-8")
