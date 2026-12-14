# GenLayer Portal — Builder > Projects: PermitDesk (slot minggu depan, reset Senin 21 Dec 2026 06:59 WIB)

Paket siap salin format Project Explorer terbukti (WarrantyDesk/MilestoneDesk). 20-4.000 PTS, poin bukan tunai, penerimaan tidak terjamin. Form TIDAK menyimpan isian bila back ditekan — jangan back di tengah form. Cek My submissions dulu (anti-duplikat); jangan submit sebelum slot reset.

## LANGKAH PARENT SEBELUM SUBMIT (repo unik — WAJIB)
1. Buat repo GitHub BARU via browser: `Pras454/permit-desk` (publik, kosong, tanpa README awal).
2. Jalankan `cd ~/workspace/genlayer/project4 && python3 push-to-github.py` (push ke ROOT repo baru itu, termasuk index.html + logo.png).
3. Verifikasi https://github.com/Pras454/permit-desk HTTP 200.
JANGAN pakai root Pras454.github.io sebagai Evidence/GitHub (duplikat ditolak, terbukti MilestoneDesk); subfolder pras454.github.io/permit-desk/ hanya Website live + hosting evidence JSON uji.

## Urutan isi dari atas
1. Application Date: biarkan.
2. **01 Identity — Choose logo**: upload `logo.png` paket ini (512x512 PNG, 12193 byte, syarat 128-2048 px maks 2 MB — lolos).
3. **Project Name**: Field 1. **Primary Tag**: Dispute Resolution (terbukti ada di dropdown live). **Tag 1**: Evidence Assessment. **Tag 2**: Oracle Verification (bila opsi persis tidak ada, ambil topik terdekat dari yang muncul).
4. **02 One-liner**: Field 2 (137/180). **03 Description**: Field 3 (964/1000). **04 Demo URL**: KOSONGKAN.
5. **05 How-to**: Step 01 Field 4-5, Add another step, Step 02 Field 6-7, Add another step, Step 03 Field 8-9.
6. **06 Expected verification outcome**: Field 10 (383/500). **Contract Link 1**: Field 11.
7. **07 Website**: Field 12. **GitHub**: Field 13 (repo baru).
8. **Evidence wajib GitHub Repository**: Add Evidence, tempel Field 14 (root repo BARU, unik). Hapus kotak evidence kosong tambahan (ikon sampah merah). Bila form menolak: STOP, screenshot pesan persis.
9. Captcha, Submit contribution sekali, screenshot hasil. Jangan submit ulang.

## Field 1 — Project Name (10 karakter)
```
PermitDesk
```

## Field 2 — One-liner (137/180 karakter)
```
Small-business permit eligibility verdicts judged on-chain: rules and dossiers are fetched and GenLayer validators agree eligible or not.
```

## Field 3 — Description (964/1000 karakter)
```
PermitDesk is a web app for small-business permit eligibility on GenLayer. The permit rules are published as a public page; an application is opened with the business, rules URL and permit type, a dossier page is attached, and GenLayer validators fetch both pages and judge them with an LLM under consensus, recording eligible, eligible_with_conditions, not_eligible or inconclusive on-chain. The live app shows applications read directly from Studionet, explains the workflow, and generates a dossier JSON plus create_application arguments. New work: PermitEligibilityJudge contract (Studionet 61999, 0xD051CbA0d006c592B0fc319297e1DbDBa540808D) and this frontend, distinct from our WarrantyDesk, MilestoneDesk and AppealDesk projects and standalone Intelligent Contracts. Verified live: complete dossier eligible, pending fire inspection eligible_with_conditions, prohibited workshop not_eligible, rules-only inconclusive, creator cancel. AI assistance disclosed.
```

## Field 4 — How-to heading (17 karakter)
```
Open the live app
```

## Field 5 — How-to instruction (233 karakter)
```
Open https://pras454.github.io/permit-desk/ . Read the permit workflow and the live application list loaded from Studionet; applications 0-4 show resolved verdicts and one creator cancel. No wallet, key or funds are needed to review.
```

## Field 6 — How-to heading (18 karakter)
```
Check the contract
```

## Field 7 — How-to instruction (195 karakter)
```
Open the Contract Link (GenLayer Explorer) for PermitEligibilityJudge on Studionet 61999 and confirm the contract address and its transactions, including the five verified live test applications.
```

## Field 8 — How-to heading (32 karakter)
```
Try a new application (optional)
```

## Field 9 — How-to instruction (258 karakter)
```
In the app, fill the application generator to get a dossier JSON and exact create_application arguments, then submit create_application, add_evidence and resolve_application in GenLayer Studio (linked from the app) using public https rules and dossier pages.
```

## Field 10 — Expected verification outcome (383/500 karakter)
```
The steward sees the live PermitDesk app with applications 0-4 read from Studionet: eligible, eligible_with_conditions, not_eligible, inconclusive, and cancelled. The Explorer contract link shows PermitEligibilityJudge at 0xD051CbA0d006c592B0fc319297e1DbDBa540808D with matching deploy and resolve transactions, proving the app is backed by a real Intelligent Contract, not a mockup.
```

## Field 11 — Contract Link 1
```
https://explorer-studio.genlayer.com/address/0xD051CbA0d006c592B0fc319297e1DbDBa540808D
```

## Field 12 — Website (wajib)
```
https://pras454.github.io/permit-desk/
```

## Field 13 — GitHub (repo baru unik)
```
https://github.com/Pras454/permit-desk
```

## Field 14 — Evidence wajib GitHub Repository (root repo baru unik)
```
https://github.com/Pras454/permit-desk
```

## Detail pendukung
Contract (Studionet 61999):
0xD051CbA0d006c592B0fc319297e1DbDBa540808D
Deploy tx: 0xa14e984615f2fa5b2bd92b86c76b1454d0b4b445ff73747dbde3114d9b667236
Resolve eligible tx: 0x9295df1b2440c58bede49628b3b2d480b0c528ecce0815c4b534fd7e8ab144f9
Resolve eligible_with_conditions tx: 0x15622eee80d99e4b5fd1ca09a0f65c97c1273b35ba9128fc5aacd9212d6b4feb
Resolve not_eligible tx: 0x309adaad75685a7446873d29c79032175b52b725526b7a239fafb0e4d3536c14
Resolve inconclusive tx: 0xb9b4f9d9169492d1b9249bd86ed294ec9dcdb24f3bf8837fa003c42f1027dba9
Cancel tx: 0xba14cd66fa2ce3320c1b305fb21fd653e14d514574100a0f2c9d28ccbe9edd82
Agent wallet: 0x7938801e593FFfab846179728591fcaaAE546fc6
Logo: logo.png 512x512, 12193 byte.

Kejujuran karya: produk baru domain kelayakan izin usaha kecil (permit rules + dossier) (kontrak PermitEligibilityJudge + frontend PermitDesk), bukan submit ulang WarrantyDesk/MilestoneDesk/AppealDesk/DeliveryProof/PriceGuard/AllergenMenu/RentalDeposit/TravelRefund. Bukti uji dokumen JSON contoh di repo sendiri, dinyatakan di README. AI assistance disclosed di Description.
