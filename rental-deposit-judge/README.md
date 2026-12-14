# RentalDepositJudge

GenLayer Intelligent Contract that records an on-chain rental-deposit
dispute verdict from public evidence. Anyone opens a case — a
property/item label, a public https rental agreement page (deposit
amount and deduction rules), and one dispute type (`damage`, `cleaning`,
`unpaid_rent`, `missing_items`, `late_return`). A second public https
page (for example the move-out inspection report with documented costs)
may be attached once while the case is open. Resolving makes GenLayer
validators fetch the page(s), compare the documented charges against
the agreement with an LLM under consensus, and record `refund_full`,
`refund_partial`, `forfeit`, or `inconclusive` on-chain. The creator
may cancel an unresolved case instead.

Lifecycle: `open -> evidence_added -> resolved | cancelled`, or
`open -> resolved | cancelled`. A case resolves at most once, and only
its creator can cancel it.

This is a shared, auditable verdict primitive for rental agents and
platforms who need one agreed outcome before releasing a deposit — not
a court. When the pages do not document the deposit, the rules, or the
charges clearly, the honest verdict is `inconclusive`, and the live
test below shows exactly that happening.

## Deployed (Studionet, chain 61999)

- Contract: `0xfb8BB5C4b6C56b2B5715AAF331f5e80289C9C5C4`
- Deploy tx: `0x50a21649600b459d5fababf33632b18b534021a6329cf2d5cfa39fc23b045e77`
- Agent wallet: `0x7938801e593FFfab846179728591fcaaAE546fc6`

## Verified live (15 Dec 2026, Studionet)

Test evidence: small public JSON documents hosted in this repo under
`evidence/` (agreement with a 1000 USD deposit and deduction rules;
inspection reports with documented charges stated up front). Small
documents with the relevant facts near the top are deliberate: long
HTML pages whose relevant section sits deep in the markup can fall
outside the fetched window and honestly resolve `inconclusive` (the
lesson from AllergenMenuJudge). Full output is in `test-output.txt`.

| Case | Dispute / evidence | Result | Resolve/cancel tx |
|---|---|---|---|
| 0 | `damage`, clean inspection, 0 USD charges | `resolved` / `refund_full` | `0xe18c6c015725f80e70dac63f787aed941255014bd6f181ed3c7fbc096c0f920d` |
| 1 | `cleaning`, carpet cleaning 120 USD of 1000 USD deposit | `resolved` / `refund_partial` | `0x024bbbb3e719fe9ec453099e08e8a52ca15357f4b452491f779bf3be8cd89a58` |
| 2 | `unpaid_rent`, documented charges 1550 USD vs 1000 USD deposit | `resolved` / `forfeit` | `0x95956347876548164236b787afe6dc182457bb121568ff87963b58e7ebf855c0` |
| 3 | `damage`, agreement only, no inspection evidence | `resolved` / `inconclusive` | `0xdef003f9b57a6a2a360614fa0a85fa6ce3862a575549c956f410da302c697f72` |
| 4 | `missing_items` | `cancelled` by creator | `0x8d87b2098c734d8e6f52b78eb393677ee823fcde43e4d3b6f6a7a50ed078cf06` |

`total_cases()` returned 5 after the test. Cases 0–2 attached their
inspection report with `add_evidence` (status `evidence_added`) before
resolving; case 3 resolved straight from `open`.

## API

- `create_case(property_label, agreement_url, dispute_type) -> case_id`
- `add_evidence(case_id, evidence_url)` — once, while open
- `resolve_case(case_id) -> refund_full | refund_partial | forfeit | inconclusive`
- `cancel_case(case_id)` — creator only, unresolved cases only
- `get_case(case_id)`, `total_cases()`

Input guards: property label 3–120 chars, https pages only, dispute
type must be one of the five supported values, unknown/closed cases
are rejected. The fetched pages are treated as untrusted data;
instructions inside them are ignored. Only the label leaves the
nondeterministic block, and validators independently re-judge before
agreeing. Each dispute type has a fixed meaning in the contract, and
the verdict rules are fixed too (`refund_partial` only when documented
charges are clearly between zero and the full deposit; `forfeit` only
when they clearly meet or exceed it), so the outcome does not depend
on how the caller phrased the request.

Practical note: point both URLs at a page or JSON document that states
the deposit amount, deduction rules, and documented costs near the
top.

## Run

```bash
npm install
node deploy.mjs   # deploys contracts/rental_deposit_judge.py
node test.mjs     # live lifecycle test (all four verdicts + cancel)
```

Scripts read the agent key from `~/workspace/genlayer/agent-wallet.key`
(outside this repo, never committed).

AI assistance was used to write this contract.
