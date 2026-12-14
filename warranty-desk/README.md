# WarrantyDesk

A complete web app for product warranty claims on GenLayer, submitted
under Builder > Projects. Shops publish warranty terms as a public
page; a claim is opened with the product, the terms URL, and a claim
type; a service-center diagnosis page is attached; GenLayer validators
fetch both pages, judge them with an LLM under consensus, and record
`covered_repair`, `covered_replacement`, `not_covered`, or an honest
`inconclusive` on-chain — one agreed record the customer, shop, and
service center can all cite before anyone repairs or replaces anything.

Live app: https://pras454.github.io/warranty-desk/

The app explains the workflow, reads the live claim list directly from
Studionet in the browser (genlayer-js via CDN), and generates a
diagnosis evidence JSON plus the exact `create_claim` arguments for a
new claim. It never asks for keys or funds; writes are submitted in
GenLayer Studio (linked from the app).

## What is new here

This is a new product, distinct from our standalone Intelligent
Contract submissions (DeliveryProofJudge, PriceGuard,
AllergenMenuJudge, RentalDepositJudge): a new backend contract
(`WarrantyClaimJudge`, warranty-claim domain) plus a user-facing web
frontend with a real claim workflow. No earlier submission is reused.

## Deployed (Studionet, chain 61999)

- Contract: `0x7F7664EcDDC2d837D9eF39676Ea144Ba37F11329`
- Deploy tx: `0xea85cc97dc91c54136ff2fecc2c9b97a20b21a2da6c44bb7cba8fa0a17dbea32`
- Explorer: https://explorer-studio.genlayer.com/address/0x7F7664EcDDC2d837D9eF39676Ea144Ba37F11329
- Studio: https://studio.genlayer.com/?import-contract=0x7F7664EcDDC2d837D9eF39676Ea144Ba37F11329
- Agent wallet: `0x7938801e593FFfab846179728591fcaaAE546fc6`

## Verified live (15 Dec 2026, Studionet)

Test evidence: small public JSON documents in `evidence/` (24-month
terms with repair/replacement rules and liquid/accident exclusions;
service diagnoses stating purchase date and fault up front). Full
output in `test-output.txt`; `total_claims()` returned 5.

| Claim | Type / evidence | Result | Resolve/cancel tx |
|---|---|---|---|
| 0 | `battery`, defect at 6 months, repairable | `resolved` / `covered_repair` | `0xeaeb75d566246011daaa10f46c9315914042ae12fe923a15ddaef7cbe1ea377a` |
| 1 | `defect`, dead on arrival at 9 days, non-repairable | `resolved` / `covered_replacement` | `0xc6ef6a325bd337b95437b5c6a8467b134fdf705374980d04092f8e393a3a9402` |
| 2 | `water_damage`, liquid damage documented | `resolved` / `not_covered` | `0x53a6a2772471818329254bd97802d9c7f45c060748e6dea636f175ce76281344` |
| 3 | `screen`, terms only, no diagnosis | `resolved` / `inconclusive` | `0xfa9524c92d7e0b16a527fe460a7fdc2577eb2decb98b0a06dfd018b0afafca88` |
| 4 | `accidental_damage` | `cancelled` by creator | `0x9f90233a0627cad2bc7e23ea025cad587407f9941e34bc8cc1bfa5b246457722` |

## API

- `create_claim(product_label, terms_url, claim_type) -> claim_id`
  (claim types: `defect`, `battery`, `screen`, `water_damage`,
  `accidental_damage`)
- `add_evidence(claim_id, evidence_url)` — once, while open
- `resolve_claim(claim_id) -> covered_repair | covered_replacement | not_covered | inconclusive`
- `cancel_claim(claim_id)` — creator only, unresolved claims only
- `get_claim(claim_id)`, `total_claims()`

Lifecycle: `open -> evidence_added -> resolved | cancelled`. Input
guards: label 3–120 chars, https pages only, fixed claim types,
unknown/closed claims rejected. Fetched pages are untrusted data;
instructions inside them are ignored, and validators independently
re-judge before agreeing.

## Run

```bash
npm install
node deploy.mjs   # deploys contracts/warranty_claim_judge.py
node test.mjs     # live lifecycle test (all four verdicts + cancel)
```

Scripts read the agent key from `~/workspace/genlayer/agent-wallet.key`
(outside this repo, never committed). The frontend is `index.html`
(static, no build step).

AI assistance was used to build this app and contract. Studionet is a
test network; verdicts are a shared record, not a court decision.
