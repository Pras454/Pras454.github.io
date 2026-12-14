# GenLayer Portal — Builder > Projects submission #1 (siap salin, Bagus tinggal submit + captcha)

## Langkah Bagus
1. Portal > Submit contribution > Builder > **Projects** (bukan Intelligent Contracts, bukan misi Internet Court).
2. Tanggal biarkan. Isi Title, Notes/Description, lalu Evidence satu per satu di bawah (Add Evidence untuk tiap URL).
3. Centang "Saya bukan robot", tap Submit contribution, screenshot hasilnya.
Slot Projects minggu ini 2, weekly Mon 00:00–Sun 23:59 UTC. PTS poin program (20–4.000), konversi GLP berkala, bukan tunai, penerimaan tidak terjamin.

## Title (salin persis)
WarrantyDesk — on-chain warranty claim verdicts web app on GenLayer

## Notes / Description (salin persis, 916 karakter, batas 1.000)
WarrantyDesk is a complete web app for product warranty claims on GenLayer. Shops publish warranty terms as a public page; a claim is opened with the product, terms URL and claim type, a service-center diagnosis page is attached, and GenLayer validators fetch both pages and judge them with an LLM under consensus, recording covered_repair, covered_replacement, not_covered or inconclusive on-chain. The live app shows claims read directly from Studionet, explains the workflow, and generates a diagnosis JSON plus exact create_claim arguments for new claims. New work: WarrantyClaimJudge contract (Studionet 61999, 0x7F7664EcDDC2d837D9eF39676Ea144Ba37F11329) and this frontend, distinct from our standalone Intelligent Contract submissions. Verified live: battery defect covered_repair, dead-on-arrival covered_replacement, water damage not_covered, terms-only inconclusive, creator cancel. AI assistance disclosed.

## Evidence 1 — live app (salin persis)
https://pras454.github.io/warranty-desk/

## Evidence 2 — GenLayer Explorer contract, WAJIB (salin persis)
https://explorer-studio.genlayer.com/address/0x7F7664EcDDC2d837D9eF39676Ea144Ba37F11329

## Evidence 3 — Studio contract, WAJIB pengganti github-repo (salin persis)
https://studio.genlayer.com/?import-contract=0x7F7664EcDDC2d837D9eF39676Ea144Ba37F11329

## Evidence 4 — source code (salin persis)
https://github.com/Pras454/Pras454.github.io/tree/main/warranty-desk

Catatan: subfolder GitHub tidak terdeteksi form sebagai github-repo (terbukti submit AllergenMenuJudge 15 Dec 2026), karena itu evidence Studio contract di atas wajib ada. Semua URL diverifikasi HTTP 200 sebelum paket ini selesai.

## Contract address (baris sendiri)
0x7F7664EcDDC2d837D9eF39676Ea144Ba37F11329

## Detail pendukung (bila form minta contract / tx)
Contract (Studionet 61999): 0x7F7664EcDDC2d837D9eF39676Ea144Ba37F11329
Deploy tx: 0xea85cc97dc91c54136ff2fecc2c9b97a20b21a2da6c44bb7cba8fa0a17dbea32
Resolve covered_repair tx: 0xeaeb75d566246011daaa10f46c9315914042ae12fe923a15ddaef7cbe1ea377a
Resolve covered_replacement tx: 0xc6ef6a325bd337b95437b5c6a8467b134fdf705374980d04092f8e393a3a9402
Resolve not_covered tx: 0x53a6a2772471818329254bd97802d9c7f45c060748e6dea636f175ce76281344
Resolve inconclusive tx: 0xfa9524c92d7e0b16a527fe460a7fdc2577eb2decb98b0a06dfd018b0afafca88
Cancel tx: 0x9f90233a0627cad2bc7e23ea025cad587407f9941e34bc8cc1bfa5b246457722
Agent wallet: 0x7938801e593FFfab846179728591fcaaAE546fc6

Kejujuran karya: produk baru (kontrak WarrantyClaimJudge + frontend WarrantyDesk), bukan submit ulang PriceGuard/AllergenMenuJudge/RentalDepositJudge. Bukti uji adalah dokumen JSON contoh yang dihosting di repo kita sendiri, dinyatakan terbuka di README; pemakaian nyata terms/diagnosis dihosting toko/service center. Jangan submit ulang bila sudah terkirim.
