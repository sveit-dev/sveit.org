#!/usr/bin/env python3
"""Fails when a page or stylesheet in the publish folder points at a file
that is not in the publish folder.

Usage: check_refs.py <publish folder>
"""
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

SITE_HOSTS = {"sveit.org", "www.sveit.org"}
URL_ATTRS = {"href", "src", "poster", "data-src"}
CSS_URL = re.compile(r"url\(\s*['\"]?([^'\")]+)['\"]?\s*\)")


class Refs(HTMLParser):
    def __init__(self):
        super().__init__()
        self.found = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for name in URL_ATTRS:
            if attrs.get(name):
                self.found.append(attrs[name])
        if attrs.get("srcset"):
            for part in attrs["srcset"].split(","):
                if part.strip():
                    self.found.append(part.strip().split()[0])
        # Open Graph and similar: <meta property="og:image" content="https://sveit.org/x.png">
        if tag == "meta" and attrs.get("content", "").startswith(("http://", "https://", "/")):
            self.found.append(attrs["content"])


def local_path(ref, base_dir, root):
    """The file a reference names inside the publish folder, or None when it
    leaves the site (another host, mail, data, a fragment on the same page)."""
    parts = urlsplit(ref)
    if parts.scheme in ("mailto", "tel", "data", "javascript", "blob"):
        return None
    if parts.scheme in ("http", "https") or ref.startswith("//"):
        if parts.hostname not in SITE_HOSTS:
            return None
        path = parts.path or "/"
    else:
        path = parts.path
        if not path:
            return None
    target = (root / path.lstrip("/")) if path.startswith("/") else (base_dir / path)
    if path.endswith("/") or target.is_dir():
        target = target / "index.html"
    return target


def main():
    root = Path(sys.argv[1]).resolve()
    missing = []
    checked = 0
    for page in sorted(root.rglob("*.html")):
        parser = Refs()
        parser.feed(page.read_text(encoding="utf-8"))
        for ref in parser.found:
            target = local_path(ref, page.parent, root)
            if target is None:
                continue
            checked += 1
            if not target.resolve().is_file() or root not in target.resolve().parents:
                missing.append(f"{page.relative_to(root)}: {ref}")
    for sheet in sorted(root.rglob("*.css")):
        for ref in CSS_URL.findall(sheet.read_text(encoding="utf-8")):
            target = local_path(ref, sheet.parent, root)
            if target is None:
                continue
            checked += 1
            if not target.resolve().is_file() or root not in target.resolve().parents:
                missing.append(f"{sheet.relative_to(root)}: {ref}")
    if missing:
        print("check_refs.py: referenced but not in the publish folder:", file=sys.stderr)
        for line in missing:
            print("  " + line, file=sys.stderr)
        return 1
    print(f"check_refs.py: {checked} local references, all present")
    return 0


if __name__ == "__main__":
    sys.exit(main())
