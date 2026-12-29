#!/usr/bin/env python3
"""Assemble src/ into a standalone index.html.

    python3 build.py            write index.html
    python3 build.py --check    fail if index.html is out of date
    python3 build.py --body F   write only the page body to F (no document
                                wrapper or Mermaid loader), for hosts that
                                supply their own

Python 3.8+, standard library only.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
OUT = ROOT / "index.html"

WRAP_TOP = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
"""


def read(path):
    with open(path, encoding="utf-8", newline="") as f:
        return f.read()


def write(path, text):
    with open(path, "w", encoding="utf-8", newline="") as f:
        f.write(text)


def body():
    """The page itself: shell, icons, the sections in filename order, scripts."""
    top = read(SRC / "shell-top.html").replace("{{styles}}", read(SRC / "styles.css"))
    sections = "".join(read(p) for p in sorted((SRC / "sections").glob("*.html")))
    return top + read(SRC / "icons.html") + sections + read(SRC / "shell-bottom.html")


def page():
    """The body plus the wrapper and the Mermaid loader a plain browser needs."""
    head, rest = body().split("</style>", 1)
    return (WRAP_TOP + head + "</style>\n</head>\n<body>" + rest.rstrip() + "\n"
            + read(SRC / "mermaid-loader.html") + "</body>\n</html>\n")


def problems(html):
    """Links to missing anchors, duplicate ids and duplicate figure numbers."""
    def repeated(items):
        return sorted({x for x in items if items.count(x) > 1})

    # Embedded icons are base64 and never contain ids or links.
    text = re.sub(r"base64,[A-Za-z0-9+/=]+", "", html)
    ids = re.findall(r'\sid="([^"]+)"', text)
    links = set(re.findall(r'href="#([^"]+)"', text))
    figures = re.findall(r"<b>Figure (\d+[a-z]?)\.", text)
    return ([f"link to missing anchor #{x}" for x in sorted(links - set(ids))]
            + [f"duplicate id {x}" for x in repeated(ids)]
            + [f"duplicate Figure {x}" for x in repeated(figures)])


def main(argv):
    if argv[:1] == ["--body"] and len(argv) == 2:
        write(argv[1], body())
        return 0
    if argv not in ([], ["--check"]):
        print(__doc__)
        return 2
    html = page()
    found = problems(html)
    for p in found:
        print("problem:", p)
    if argv:
        if not OUT.exists() or read(OUT) != html:
            found.append("stale")
            print("index.html is out of date: run python3 build.py")
    else:
        write(OUT, html)
        print(f"wrote {OUT.name}: {len(html):,} characters, "
              f"{html.count('<pre class=' + chr(34) + 'mermaid')} Mermaid diagrams")
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
