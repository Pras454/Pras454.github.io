# GenLayer Portal — Builder submission #3 (siap salin, Bagus tinggal submit + captcha)

## Title (salin persis)
AllergenMenuJudge — on-chain dietary-safety verdict Intelligent Contract

## Category
Builder / Intelligent Contract

## Description (salin persis)
AllergenMenuJudge is a GenLayer Intelligent Contract that records an on-chain dietary-safety verdict for a dish or packaged food. Anyone opens a check with a dish name, a public https menu or ingredient page, and one dietary restriction (vegan, vegetarian, gluten_free, nut_free, dairy_free, egg_free, soy_free); a second public evidence page may be attached once while the check is open. Resolving makes GenLayer validators fetch the page(s), read the ingredients with an LLM under consensus, and record safe / unsafe / inconclusive on-chain; the creator can cancel an unresolved check instead. Lifecycle: open -> evidence_added -> resolved | cancelled, a check resolves at most once. Deployed on Studionet (chain 61999) at 0xB23EE714e0144Ad57658884C7f83dDFBE43cAa9a and verified live with Open Food Facts ingredient data: Evian mineral water resolved safe for gluten_free, Nutella hazelnut spread resolved unsafe for nut_free with a second evidence page attached, an HTML page whose ingredients sat past the fetched window honestly resolved inconclusive, and creator cancels were verified. Repo contains the contract, deploy and live lifecycle test scripts with full output. AI assistance disclosed.

## Evidence / link (salin persis)
https://github.com/Pras454/Pras454.github.io/tree/main/allergen-menu-judge

## Contract address (baris sendiri)
0xB23EE714e0144Ad57658884C7f83dDFBE43cAa9a

## Detail pendukung (bila form minta contract / tx)
Contract (Studionet 61999): 0xB23EE714e0144Ad57658884C7f83dDFBE43cAa9a
Deploy tx: 0x5d96cd2965222c8c1ce4e4807ba900d76401dd3d154111526f16032b98e25083
Resolve safe tx (Evian, gluten_free): 0x54350ef7c4b34402f30cc805a91e12b573f1208888f0dcf06c2a1464dd716e74
Resolve unsafe tx (Nutella, nut_free, evidence attached): 0xcd0dd1c79f24c9b474524187b72fa0adc1c6ca76b74a124cd42e58c33f47fbdc
Resolve inconclusive tx (HTML page, ingredients past fetch window): 0xe67cbf10bf7deb15e6eff8fe3bebebcc0be30236be04e73dd8146d5907857c50
Cancel tx: 0xe121c05e891d2a0a071ccb3183bc0ac9e47402e7f3e100c7bc6202efa3e208e9
Agent wallet: 0x7938801e593FFfab846179728591fcaaAE546fc6

Catatan: GLP/Builder Points adalah poin program yang dikonversi berkala, bukan tunai, dan penerimaan/poin tidak terjamin. Repo khusus `allergen-menu-judge` belum bisa dibuat via API (PAT 403 create-repo); file dipublikasikan di subfolder repo publik Pras454.github.io. Bila repo khusus dibuat lewat browser, jalankan push-to-github.py lalu ganti link evidence di atas.
