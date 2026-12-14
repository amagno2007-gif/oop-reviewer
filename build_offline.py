"""Build the single-file, offline shareable version of the OOP reviewer."""

from pathlib import Path

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "index.html"
OUTPUT = ROOT / "OOP-Final-Reviewer.html"

html = SOURCE.read_text(encoding="utf-8")
css = (ROOT / "styles.css").read_text(encoding="utf-8")
data = (ROOT / "data.js").read_text(encoding="utf-8")
app = (ROOT / "app.js").read_text(encoding="utf-8")

html = html.replace(
    '<link rel="stylesheet" href="styles.css">',
    "<style>\n" + css + "\n</style>",
)
html = html.replace(
    '<script src="data.js"></script>',
    "<script>\n" + data + "\n</script>",
)
html = html.replace(
    '<script src="app.js"></script>',
    "<script>\n" + app + "\n</script>",
)

if 'href="styles.css"' in html or 'src="data.js"' in html or 'src="app.js"' in html:
    raise SystemExit("A source reference was not inlined; check the tags in index.html.")

OUTPUT.write_text(html, encoding="utf-8")
print(f"Built {OUTPUT.name}: {OUTPUT.stat().st_size:,} bytes")
