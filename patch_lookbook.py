#!/usr/bin/env python3
"""
Safely cleans lookbook.html in place while preserving all 38 embedded base64 images.
Automatically creates a backup at lookbook.html.bak before making any edits.

Usage (inside your loomwell-ops.github.io repo root):
    python3 patch_lookbook.py
"""
import re
import shutil
from pathlib import Path

src = Path("lookbook.html")
if not src.exists():
    raise SystemExit("Error: run this script in the same folder as lookbook.html")

backup = Path("lookbook.html.bak")
shutil.copy2(src, backup)
print(f"Backup saved to {backup}")

html = src.read_text(encoding="utf-8")

# 1. Remove toolbar clutter ("38 / 38 pre-loaded" & "Fit: No Crop (Safe)")
html = re.sub(r'<div class="status">.*?</div>', "", html, flags=re.S)
html = re.sub(r'<button class="btn" id="fitToggleBtn">.*?</button>', "", html, flags=re.S)

# 2. Remove "Blind Submission"
html = html.replace("Blind Submission", "")

# 3. Change "Ongoing creative direction" to past tense
html = html.replace(
    "Ongoing creative direction for five U.S. DHL Express Service Points.",
    "Creative direction for five U.S. DHL Express Service Points (Jan – Oct 2026)."
)

# 4. Mention testing & NDA once (on page 2) and remove duplicate NDA/testing copy
html = html.replace("Results are under NDA.", "")
html = html.replace(
    "Each cover is sized for $1/day Meta tests, to see which hook stops the scroll before any real spend.",
    "Covers were sized for $1/day Meta hook tests before scaling spend (client ad results are under NDA)."
)

# 5. Cut entries down to image, title, and one line by removing Goal, Strategic Role,
#    Testing Plan, KPI bars, Brief boxes, and Spec strips via clean CSS override
cleanup_css = """
/* ---- Clean Monograph Override (Image + Title + One Line) ---- */
.spread-sub,
.craft-box,
.kpi-bar,
.kpi-bar-3,
.initiald-brief,
.spec-strip,
.meta-code {
  display: none !important;
}
.meta-desc {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}
"""

if "/* ---- Clean Monograph Override" not in html:
    html = html.replace("</style>", cleanup_css + "\n</style>", 1)

src.write_text(html, encoding="utf-8")
print("Done! lookbook.html updated. Open it in your browser to verify, or restore from lookbook.html.bak if needed.")
