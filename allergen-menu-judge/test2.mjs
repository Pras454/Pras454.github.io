// Second live run: Open Food Facts HTML pages put ingredients past the
// fetched window (check 0 honestly resolved inconclusive), so this run
// uses the same public ingredient data via the OFF JSON API with a fields
// filter, which returns a small document with ingredients up front.
//  check 3: Evian mineral water, gluten_free -> expect safe
//  check 4: Nutella hazelnut spread, nut_free -> expect unsafe (+evidence)
//  check 5: created then cancelled by creator -> expect cancelled
// Reads retry on transient "server busy" RPC errors.
import { client, write } from "./client.mjs";
import { readFileSync } from "fs";

const addr = process.argv[2] || readFileSync("contract-address.txt", "utf8").trim();
const api = (barcode) =>
  `https://world.openfoodfacts.org/api/v2/product/${barcode}.json?fields=product_name,ingredients_text,allergens_tags,labels_tags`;
const EVIAN = api("3068320109596");
const NUTELLA = api("8000500357729");
const NUTELLA2 = api("8000500278802");

async function readRetry(functionName, args) {
  for (let i = 0; i < 12; i++) {
    try {
      return await client.readContract({ address: addr, functionName, args });
    } catch (e) {
      console.log("read retry", i, String(e.message || e).slice(0, 120));
      await new Promise((r) => setTimeout(r, 8000));
    }
  }
  throw new Error("read failed after retries: " + functionName);
}

console.log("contract", addr);
console.log("total before", await readRetry("total_checks", []));
console.log("check1 from first run", await readRetry("get_check", [1]));

await write(addr, "create_check", ["Evian mineral water", EVIAN, "gluten_free"]);
await write(addr, "create_check", ["Nutella hazelnut spread", NUTELLA, "nut_free"]);
await write(addr, "create_check", ["Nutella hazelnut spread", NUTELLA, "vegan"]);
await write(addr, "add_evidence", [4, NUTELLA2]);

await write(addr, "resolve_check", [3]);
console.log("check3", await readRetry("get_check", [3]));

await write(addr, "resolve_check", [4]);
console.log("check4", await readRetry("get_check", [4]));

await write(addr, "cancel_check", [5]);
console.log("check5", await readRetry("get_check", [5]));

console.log("total after", await readRetry("total_checks", []));
