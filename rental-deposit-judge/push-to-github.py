#!/usr/bin/env python3
"""Publish RentalDepositJudge files to Pras454/Pras454.github.io under
rental-deposit-judge/ via the GitHub Contents API (PAT cannot create a
dedicated repo). Uses the registered custom.github connector helper;
no token in this file. Pass file paths as arguments, or no arguments
for the default full file list."""
import base64, json, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).parent
GH = str(Path.home() / "workspace/custom-connectors/custom.github/bin/gh.py")
REPO = "Pras454/Pras454.github.io"
PREFIX = "rental-deposit-judge"
DEFAULT = ["README.md","SUBMISSION.md",".gitignore","package.json","package-lock.json",
"client.mjs","deploy.mjs","test.mjs","test-output.txt","deploy-output.txt",
"contract-address.txt","push-to-github.py","contracts/rental_deposit_judge.py",
"evidence/agreement.json","evidence/inspection-clean.json",
"evidence/inspection-minor.json","evidence/inspection-major.json"]
def gh(method, path, body=None):
    cmd=[GH,method,path]
    if body is not None:
        tmp=ROOT/".push-body.json"; tmp.write_text(json.dumps(body)); cmd.append("@"+str(tmp))
    r=subprocess.run(cmd,capture_output=True,text=True)
    if r.returncode!=0:
        print(method,path,"FAILED",r.stderr.strip()[:300]); return None
    return json.loads(r.stdout) if r.stdout.strip() else {}
def main():
    files=sys.argv[1:] or DEFAULT
    for rel in files:
        data=(ROOT/rel).read_bytes()
        body={"message":f"Add rental-deposit-judge/{rel}","content":base64.b64encode(data).decode()}
        existing=gh("GET",f"/repos/{REPO}/contents/{PREFIX}/{rel}")
        if existing and "sha" in existing: body["sha"]=existing["sha"]
        out=gh("PUT",f"/repos/{REPO}/contents/{PREFIX}/{rel}",body)
        print(rel,"->","ok" if out else "FAILED")
    print("done: https://github.com/Pras454/Pras454.github.io/tree/main/rental-deposit-judge")
if __name__=="__main__": main()
