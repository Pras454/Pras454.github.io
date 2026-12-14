// Live lifecycle test for WarrantyDesk backend contract.
// Evidence = small public JSON documents hosted in this repo.
//  claim 0: battery defect, 6 months, repairable   -> covered_repair
//  claim 1: dead on arrival, 9 days, non-repairable -> covered_replacement
//  claim 2: water damage, excluded                  -> not_covered
//  claim 3: terms only, no diagnosis                -> inconclusive
//  claim 4: created then cancelled by creator       -> cancelled
import { client, write } from "./client.mjs";
import { readFileSync } from "fs";
const addr = process.argv[2] || readFileSync("contract-address.txt", "utf8").trim();
const BASE = "https://pras454.github.io/warranty-desk/evidence";
const TERMS = `${BASE}/warranty-terms.json`;
async function readRetry(functionName, args) {
  for (let i = 0; i < 12; i++) {
    try { return await client.readContract({ address: addr, functionName, args }); }
    catch (e) { console.log("read retry", i, String(e.message || e).slice(0, 120)); await new Promise((r) => setTimeout(r, 8000)); }
  }
  throw new Error("read failed after retries: " + functionName);
}
console.log("contract", addr);
console.log("total before", await readRetry("total_claims", []));
await write(addr, "create_claim", ["Aurora X5 smartphone", TERMS, "battery"]);
await write(addr, "create_claim", ["Aurora X5 smartphone", TERMS, "defect"]);
await write(addr, "create_claim", ["Aurora X5 smartphone", TERMS, "water_damage"]);
await write(addr, "create_claim", ["Aurora X5 smartphone", TERMS, "screen"]);
await write(addr, "create_claim", ["Aurora X5 smartphone", TERMS, "accidental_damage"]);
await write(addr, "add_evidence", [0, `${BASE}/diagnosis-repair.json`]);
await write(addr, "add_evidence", [1, `${BASE}/diagnosis-replacement.json`]);
await write(addr, "add_evidence", [2, `${BASE}/diagnosis-excluded.json`]);
for (const id of [0, 1, 2, 3]) {
  await write(addr, "resolve_claim", [id]);
  console.log("claim" + id, await readRetry("get_claim", [id]));
}
await write(addr, "cancel_claim", [4]);
console.log("claim4", await readRetry("get_claim", [4]));
console.log("total after", await readRetry("total_claims", []));
