# GenLayer Portal — Builder submission #4 (siap salin, Bagus tinggal submit + captcha)

## Title (salin persis)
RentalDepositJudge — on-chain rental-deposit dispute verdict Intelligent Contract

## Category
Builder / Intelligent Contract

## Description (salin persis)
RentalDepositJudge is a GenLayer Intelligent Contract that records an on-chain verdict for a rental deposit dispute. Anyone opens a case with a property/item label, a public https rental agreement page stating the deposit amount and deduction rules, and one dispute type (damage, cleaning, unpaid_rent, missing_items, late_return); a second public evidence page, such as the move-out inspection report with documented costs, may be attached once while the case is open. Resolving makes GenLayer validators fetch the page(s), compare the documented charges against the agreement with an LLM under consensus, and record refund_full / refund_partial / forfeit / inconclusive on-chain; the creator can cancel an unresolved case instead. Lifecycle: open -> evidence_added -> resolved | cancelled, a case resolves at most once. Deployed on Studionet (chain 61999) at 0xfb8BB5C4b6C56b2B5715AAF331f5e80289C9C5C4 and verified live end to end: a clean inspection with zero charges resolved refund_full, documented 120 USD cleaning charges against a 1000 USD deposit resolved refund_partial, documented 1550 USD charges resolved forfeit, an agreement with no inspection evidence honestly resolved inconclusive, and a creator cancel was verified. Repo contains the contract, the public JSON evidence documents, and deploy plus live lifecycle test scripts with full output. AI assistance disclosed.

## Evidence / link (salin persis)
https://github.com/Pras454/Pras454.github.io/tree/main/rental-deposit-judge

## Contract address (baris sendiri)
0xfb8BB5C4b6C56b2B5715AAF331f5e80289C9C5C4

## Detail pendukung (bila form minta contract / tx)
Contract (Studionet 61999): 0xfb8BB5C4b6C56b2B5715AAF331f5e80289C9C5C4
Deploy tx: 0x50a21649600b459d5fababf33632b18b534021a6329cf2d5cfa39fc23b045e77
Resolve refund_full tx (clean inspection, 0 USD charges): 0xe18c6c015725f80e70dac63f787aed941255014bd6f181ed3c7fbc096c0f920d
Resolve refund_partial tx (120 USD of 1000 USD deposit): 0x024bbbb3e719fe9ec453099e08e8a52ca15357f4b452491f779bf3be8cd89a58
Resolve forfeit tx (1550 USD documented charges): 0x95956347876548164236b787afe6dc182457bb121568ff87963b58e7ebf855c0
Resolve inconclusive tx (agreement only, no inspection): 0xdef003f9b57a6a2a360614fa0a85fa6ce3862a575549c956f410da302c697f72
Cancel tx: 0x8d87b2098c734d8e6f52b78eb393677ee823fcde43e4d3b6f6a7a50ed078cf06
Agent wallet: 0x7938801e593FFfab846179728591fcaaAE546fc6

Catatan: GLP/Builder Points adalah poin program yang dikonversi berkala, bukan tunai, dan penerimaan/poin tidak terjamin. File dipublikasikan di subfolder repo publik Pras454.github.io karena PAT tidak bisa membuat repo khusus (403 create-repo), pola sama seperti AllergenMenuJudge. Submit Portal + captcha langkah Bagus, sekalian PriceGuard + AllergenMenuJudge; jangan submit ulang bila sudah terkirim.
