# PermitDesk

Web app + GenLayer Intelligent Contract (`PermitEligibilityJudge`) for kelayakan izin usaha kecil (permit rules + dossier).
The rules are published as a public https page; an item is opened with
a label, the rules URL, and a type; one public https evidence page may
be attached while open. Resolving makes GenLayer validators fetch both
pages, judge them with an LLM under consensus, and record the verdict
on-chain. Lifecycle: `open -> evidence_added -> resolved | cancelled`;
resolves at most once, only its creator can cancel.

Live app: https://pras454.github.io/permit-desk/
Contract (Studionet 61999): `0xD051CbA0d006c592B0fc319297e1DbDBa540808D`
Deploy tx: `0xa14e984615f2fa5b2bd92b86c76b1454d0b4b445ff73747dbde3114d9b667236` · Agent wallet: `0x7938801e593FFfab846179728591fcaaAE546fc6`
Explorer: https://explorer-studio.genlayer.com/address/0xD051CbA0d006c592B0fc319297e1DbDBa540808D
Studio: https://studio.genlayer.com/?import-contract=0xD051CbA0d006c592B0fc319297e1DbDBa540808D

## Verified live (15 Dec 2026, Studionet)

Test evidence: small public JSON documents under `evidence/` with the
rules and documented facts stated up front (hosted at
https://pras454.github.io/permit-desk/evidence/ for the live test; the
same files are in this repo). Full output in `test-output.txt`.

| # | Evidence | Result | Resolve tx |
|---|---|---|---|
| 0 | documented facts | `resolved` / `eligible` | `0x9295df1b2440c58bede49628b3b2d480b0c528ecce0815c4b534fd7e8ab144f9` |
| 1 | documented facts | `resolved` / `eligible_with_conditions` | `0x15622eee80d99e4b5fd1ca09a0f65c97c1273b35ba9128fc5aacd9212d6b4feb` |
| 2 | documented facts | `resolved` / `not_eligible` | `0x309adaad75685a7446873d29c79032175b52b725526b7a239fafb0e4d3536c14` |
| 3 | documented facts | `resolved` / `inconclusive` | `0xb9b4f9d9169492d1b9249bd86ed294ec9dcdb24f3bf8837fa003c42f1027dba9` |
| 4 | no evidence | `cancelled` by creator | `0xba14cd66fa2ce3320c1b305fb21fd653e14d514574100a0f2c9d28ccbe9edd82` |

`total_applications()` returned 5 after the test.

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
