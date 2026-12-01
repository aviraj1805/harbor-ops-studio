"""Rebuild the browser's offline playbook bundle after editing documents/*.md."""
import json
from pathlib import Path

import markdown

root = Path(__file__).resolve().parent
documents = {}
for path in sorted((root / "documents").glob("*.md")):
    title, body = path.read_text(encoding="utf-8").split("\n", 1)
    documents[path.stem[:2]] = {"title": title.removeprefix("# "), "html": markdown.markdown(body)}
(root / "playbooks.js").write_text("const playbooks = " + json.dumps(documents, indent=2) + ";\n", encoding="utf-8")
