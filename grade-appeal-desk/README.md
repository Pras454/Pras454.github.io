# AppealDesk

Web app + GenLayer Intelligent Contract (`GradeAppealJudge`) for sengketa nilai akademik (rubric + marking report).
The rules are published as a public https page; an item is opened with
a label, the rules URL, and a type; one public https evidence page may
be attached while open. Resolving makes GenLayer validators fetch both
pages, judge them with an LLM under consensus, and record the verdict
on-chain. Lifecycle: `open -> evidence_added -> resolved | cancelled`;
resolves at most once, only its creator can cancel.

Live app: https://pras454.github.io/grade-appeal-desk/
Contract (Studionet 61999): `0x3c52f485D67A8A4E411A63e7c6d88076Eb3db85a`
Deploy tx: `0x55ef625b8e2917e3729fd324147d87aea5f75d43341d969a01b84dd489d68db6` · Agent wallet: `0x7938801e593FFfab846179728591fcaaAE546fc6`
Explorer: https://explorer-studio.genlayer.com/address/0x3c52f485D67A8A4E411A63e7c6d88076Eb3db85a
Studio: https://studio.genlayer.com/?import-contract=0x3c52f485D67A8A4E411A63e7c6d88076Eb3db85a

## Verified live (15 Dec 2026, Studionet)

Test evidence: small public JSON documents under `evidence/` with the
rules and documented facts stated up front (hosted at
https://pras454.github.io/grade-appeal-desk/evidence/ for the live test; the
same files are in this repo). Full output in `test-output.txt`.

| # | Evidence | Result | Resolve tx |
|---|---|---|---|
| 0 | documented facts | `resolved` / `grade_raised` | `0xd8a2270e6c6c37e0f4c7fac7ee16859145326b3f57a8041e315ad15be8369032` |
| 1 | documented facts | `resolved` / `grade_upheld` | `0xc8577c269a3b0e7b047c51a253924b77c536224337a3b03eff8aa9b5fcfe9d1d` |
| 2 | documented facts | `resolved` / `regrade_required` | `0x481c138d88c26608458a7df2ab7e977c2b9df8dad9b02ad8583a18aba808f5f3` |
| 3 | documented facts | `resolved` / `inconclusive` | `0xd533325db955ab20a3ce4da314954367793e07cde4ec27b8d8a29a653c069360` |
| 4 | no evidence | `cancelled` by creator | `0x98f33ea4d6a2df97fbbd46f3d9ef8c5209cb9bf3abcd29a98eaf06603ae59d8a` |

`total_appeals()` returned 5 after the test.

## Run

```bash
npm install
node deploy.mjs
node test.mjs
```

Scripts read the agent key from `~/workspace/genlayer/agent-wallet.key`
(outside this repo, never committed). Fetched pages are untrusted
data; instructions inside them are ignored, and validators
independently re-judge before agreeing. Inconclusive is the honest
verdict when rules or facts are not documented clearly.

AI assistance was used to build this app and its contract.
