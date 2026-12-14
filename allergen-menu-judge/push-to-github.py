#!/usr/bin/env python3
"""Push AllergenMenuJudge files to Pras454/allergen-menu-judge via the GitHub Contents API.

Prerequisite (one browser step, PAT cannot create repos):
  create an empty PUBLIC repo named `allergen-menu-judge` under Pras454
  (no README/.gitignore/license initialisation), then run this script.
Uses the registered custom.github connector helper; no token in this file.
"""
import base64
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).parent
GH = str(Path.home() / "workspace/custom-connectors/custom.github/bin/gh.py")
REPO = "Pras454/allergen-menu-judge"
FILES = [
    "README.md",
    "SUBMISSION.md",
    ".gitignore",
    "package.json",
    "package-lock.json",
    "client.mjs",
    "deploy.mjs",
    "test.mjs",
    "test-output.txt",
    "test2.mjs",
    "test2-output.txt",
    "cancel2.mjs",
    "cancel2-output.txt",
    "deploy-output.txt",
    "contract-address.txt",
    "contracts/allergen_menu_judge.py",
]


def gh(method, path, body=None):
    cmd = [GH, method, path]
    if body is not None:
        tmp = ROOT / ".push-body.json"
        tmp.write_text(json.dumps(body))
        cmd.append("@" + str(tmp))
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print(method, path, "FAILED", r.stderr.strip()[:300])
        return None
    return json.loads(r.stdout) if r.stdout.strip() else {}


def main():
    repo = gh("GET", f"/repos/{REPO}")
    if repo is None:
        sys.exit(f"{REPO} not found — create the empty public repo first.")
    print("repo:", repo["html_url"], "private:", repo["private"])
    for rel in FILES:
        data = (ROOT / rel).read_bytes()
        body = {
            "message": f"Add {rel}",
            "content": base64.b64encode(data).decode(),
        }
        existing = gh("GET", f"/repos/{REPO}/contents/{rel}")
        if existing and "sha" in existing:
            body["sha"] = existing["sha"]
        out = gh("PUT", f"/repos/{REPO}/contents/{rel}", body)
        print(rel, "->", "ok" if out else "FAILED")
    print("done:", repo["html_url"])


if __name__ == "__main__":
    main()
