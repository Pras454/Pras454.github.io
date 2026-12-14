# GenLayer Portal — Builder > Projects submission #2 (siap salin, Bagus tinggal submit + captcha)

## Langkah Bagus
1. Portal > Submit contribution > Builder > **Projects** (bukan Intelligent Contracts, bukan misi Internet Court). Ini slot Projects KEDUA minggu ini; WarrantyDesk adalah slot pertama — jangan tertukar, jangan submit ulang yang sama.
2. Tanggal biarkan. Isi Title, Notes/Description, lalu Evidence satu per satu di bawah (Add Evidence untuk tiap URL).
3. Centang "Saya bukan robot", tap Submit contribution, screenshot hasilnya.
Slot Projects minggu ini 2, weekly Mon 00:00–Sun 23:59 UTC. PTS poin program (20–4.000), konversi GLP berkala, bukan tunai, penerimaan tidak terjamin.

## Title (salin persis)
MilestoneDesk — on-chain freelance milestone payment verdicts web app on GenLayer

## Notes / Description (salin persis, 989 karakter, batas 1.000)
MilestoneDesk is a web app for freelance milestone payment disputes on GenLayer. The milestone terms (statement of work: deliverables, acceptance criteria, deadline, payment rules) are published as a public page; a dispute is opened with the project, terms URL and dispute type, a delivery report page is attached, and GenLayer validators fetch both pages and judge them with an LLM under consensus, recording release_full, release_partial, withhold or inconclusive on-chain. The live app shows disputes read directly from Studionet, explains the workflow, and generates a delivery-report JSON plus create_dispute arguments. New work: MilestoneDisputeJudge contract (Studionet 61999, 0xC59df3c5A6551DdC4f4283f6C8cdE8034DE73Ce6) and this frontend, distinct from our WarrantyDesk project and standalone Intelligent Contracts. Verified live: complete delivery release_full, missing email release_partial, no delivery withhold, terms-only inconclusive, creator cancel. AI assistance disclosed.
## Evidence 1 — live app (salin persis)
https://pras454.github.io/milestone-desk/

## Evidence 2 — GenLayer Explorer contract, WAJIB (salin persis)
https://explorer-studio.genlayer.com/address/0xC59df3c5A6551DdC4f4283f6C8cdE8034DE73Ce6

## Evidence 3 — Studio contract, WAJIB pengganti github-repo (salin persis)
https://studio.genlayer.com/?import-contract=0xC59df3c5A6551DdC4f4283f6C8cdE8034DE73Ce6

## Evidence 4 — source code (salin persis)
https://github.com/Pras454/Pras454.github.io/tree/main/milestone-desk

Catatan: subfolder GitHub tidak terdeteksi form sebagai github-repo (terbukti submit AllergenMenuJudge 15 Dec 2026), karena itu evidence Studio contract di atas wajib ada. Semua URL diverifikasi HTTP 200 sebelum paket ini selesai.

## Contract address (baris sendiri)
0xC59df3c5A6551DdC4f4283f6C8cdE8034DE73Ce6

## Detail pendukung (bila form minta contract / tx)
Contract (Studionet 61999): 0xC59df3c5A6551DdC4f4283f6C8cdE8034DE73Ce6
Deploy tx: 0xbccd194ddb7d70db638e76b1956894a07383c024485b48dd95630dafd8cf60cb
Resolve release_full tx: 0x511ae4498ad7fc6457dc8612a9312b800d4df7f13b11bddea1f2952fb3597359
Resolve release_partial tx: 0x865f6bc7e92a1a6c50d6cb63752e420080f227a9f2c722d0609006638513cc4a
Resolve withhold tx: 0x023148f044c8599d30e3264453e9b0cd1c2763e5ab091d6a3b03922f99fb9bc9
Resolve inconclusive tx: 0xfc3f5da50596abfa6350e7e5dca341fdb0682ba01ba31f5629bba3e75b8f675d
Cancel tx: 0x19c302c43833f244eecc84a6c4862d3c9eb1e074a935c6b3cbdfc5be8303db1a
Agent wallet: 0x7938801e593FFfab846179728591fcaaAE546fc6

Kejujuran karya: produk baru domain sengketa pembayaran milestone freelance (kontrak MilestoneDisputeJudge + frontend MilestoneDesk), bukan submit ulang WarrantyDesk/DeliveryProofJudge/PriceGuard/AllergenMenuJudge/RentalDepositJudge/WarrantyClaimJudge. Bukti uji adalah dokumen JSON contoh yang dihosting di repo kita sendiri, dinyatakan terbuka di README; pemakaian nyata terms/delivery report dihosting klien/freelancer. Jangan submit ulang bila sudah terkirim.
