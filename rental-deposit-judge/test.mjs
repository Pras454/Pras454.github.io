// Live lifecycle test. Evidence = small public JSON documents (deposit,
// rules, charges stated up front) hosted in this repo, so validators do
// not have to find the relevant section deep in a long HTML page -- the
// root cause of AllergenMenuJudge check 0 resolving inconclusive.
//  case 0: clean inspection, $0 charges        -> refund_full
//  case 1: minor damage, $120 of $1000 deposit -> refund_partial
//  case 2: major damage + unpaid, $1550       -> forfeit
//  case 3: agreement only, no inspection       -> inconclusive
//  case 4: created then cancelled by creator   -> cancelled
// Reads retry on transient "server busy" RPC errors.
import { client, write } from "./client.mjs";
import { readFileSync } from "fs";
const addr = process.argv[2] || readFileSync("contract-address.txt", "utf8").trim();
const BASE = "https://pras454.github.io/rental-deposit-judge/evidence";
const AGREEMENT = `${BASE}/agreement.json`;
async function readRetry(functionName, args) {
  for (let i = 0; i < 12; i++) {
    try { return await client.readContract({ address: addr, functionName, args }); }
    catch (e) { console.log("read retry", i, String(e.message || e).slice(0, 120)); await new Promise((r) => setTimeout(r, 8000)); }
  }
  throw new Error("read failed after retries: " + functionName);
}
console.log("contract", addr);
console.log("total before", await readRetry("total_cases", []));
await write(addr, "create_case", ["Unit 4B furnished apartment", AGREEMENT, "damage"]);
await write(addr, "create_case", ["Unit 4B furnished apartment", AGREEMENT, "cleaning"]);
await write(addr, "create_case", ["Unit 4B furnished apartment", AGREEMENT, "unpaid_rent"]);
await write(addr, "create_case", ["Unit 4B furnished apartment", AGREEMENT, "damage"]);
await write(addr, "create_case", ["Unit 4B furnished apartment", AGREEMENT, "missing_items"]);
await write(addr, "add_evidence", [0, `${BASE}/inspection-clean.json`]);
await write(addr, "add_evidence", [1, `${BASE}/inspection-minor.json`]);
await write(addr, "add_evidence", [2, `${BASE}/inspection-major.json`]);
for (const id of [0, 1, 2, 3]) {
  await write(addr, "resolve_case", [id]);
  console.log("case" + id, await readRetry("get_case", [id]));
}
await write(addr, "cancel_case", [4]);
console.log("case4", await readRetry("get_case", [4]));
console.log("total after", await readRetry("total_cases", []));
