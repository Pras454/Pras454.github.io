# GenLayer Portal — Builder > Projects: AppealDesk (slot minggu depan, reset Senin 21 Dec 2026 06:59 WIB)

Paket siap salin format Project Explorer terbukti (WarrantyDesk/MilestoneDesk). 20-4.000 PTS, poin bukan tunai, penerimaan tidak terjamin. Form TIDAK menyimpan isian bila back ditekan — jangan back di tengah form. Cek My submissions dulu (anti-duplikat); jangan submit sebelum slot reset.

## LANGKAH PARENT SEBELUM SUBMIT (repo unik — WAJIB)
1. Buat repo GitHub BARU via browser: `Pras454/grade-appeal-desk` (publik, kosong, tanpa README awal).
2. Jalankan `cd ~/workspace/genlayer/project3 && python3 push-to-github.py` (push ke ROOT repo baru itu, termasuk index.html + logo.png).
3. Verifikasi https://github.com/Pras454/grade-appeal-desk HTTP 200.
JANGAN pakai root Pras454.github.io sebagai Evidence/GitHub (duplikat ditolak, terbukti MilestoneDesk); subfolder pras454.github.io/grade-appeal-desk/ hanya Website live + hosting evidence JSON uji.

## Urutan isi dari atas
1. Application Date: biarkan.
2. **01 Identity — Choose logo**: upload `logo.png` paket ini (512x512 PNG, 11534 byte, syarat 128-2048 px maks 2 MB — lolos).
3. **Project Name**: Field 1. **Primary Tag**: Dispute Resolution (terbukti ada di dropdown live). **Tag 1**: Evidence Assessment. **Tag 2**: Appeal Review (bila opsi persis tidak ada, ambil topik terdekat dari yang muncul).
4. **02 One-liner**: Field 2 (143/180). **03 Description**: Field 3 (927/1000). **04 Demo URL**: KOSONGKAN.
5. **05 How-to**: Step 01 Field 4-5, Add another step, Step 02 Field 6-7, Add another step, Step 03 Field 8-9.
6. **06 Expected verification outcome**: Field 10 (368/500). **Contract Link 1**: Field 11.
7. **07 Website**: Field 12. **GitHub**: Field 13 (repo baru).
8. **Evidence wajib GitHub Repository**: Add Evidence, tempel Field 14 (root repo BARU, unik). Hapus kotak evidence kosong tambahan (ikon sampah merah). Bila form menolak: STOP, screenshot pesan persis.
9. Captcha, Submit contribution sekali, screenshot hasil. Jangan submit ulang.

## Field 1 — Project Name (10 karakter)
```
AppealDesk
```

## Field 2 — One-liner (143/180 karakter)
```
Academic grade appeal verdicts judged on-chain: rubric and marking reports are fetched and GenLayer validators agree raise, uphold, or regrade.
```

## Field 3 — Description (927/1000 karakter)
```
AppealDesk is a web app for academic grade appeals on GenLayer. The rubric and appeal rules are published as a public page; an appeal is opened with the course, rubric URL and appeal type, a marking-report page is attached, and GenLayer validators fetch both pages and judge them with an LLM under consensus, recording grade_raised, grade_upheld, regrade_required or inconclusive on-chain. The live app shows appeals read directly from Studionet, explains the workflow, and generates a marking-report JSON plus create_appeal arguments. New work: GradeAppealJudge contract (Studionet 61999, 0x3c52f485D67A8A4E411A63e7c6d88076Eb3db85a) and this frontend, distinct from our WarrantyDesk and MilestoneDesk projects and standalone Intelligent Contracts. Verified live: arithmetic error grade_raised, correct marking grade_upheld, rubric misapplied regrade_required, rubric-only inconclusive, creator cancel. AI assistance disclosed.
```

## Field 4 — How-to heading (17 karakter)
```
Open the live app
```

## Field 5 — How-to instruction (229 karakter)
```
Open https://pras454.github.io/grade-appeal-desk/ . Read the appeal workflow and the live appeal list loaded from Studionet; appeals 0-4 show resolved verdicts and one creator cancel. No wallet, key or funds are needed to review.
```

## Field 6 — How-to heading (18 karakter)
```
Check the contract
```

## Field 7 — How-to instruction (184 karakter)
```
Open the Contract Link (GenLayer Explorer) for GradeAppealJudge on Studionet 61999 and confirm the contract address and its transactions, including the five verified live test appeals.
```

## Field 8 — How-to heading (27 karakter)
```
Try a new appeal (optional)
```

## Field 9 — How-to instruction (246 karakter)
```
In the app, fill the appeal generator to get a marking-report JSON and exact create_appeal arguments, then submit create_appeal, add_evidence and resolve_appeal in GenLayer Studio (linked from the app) using public https rubric and marking pages.
```

## Field 10 — Expected verification outcome (368/500 karakter)
```
The steward sees the live AppealDesk app with appeals 0-4 read from Studionet: grade_raised, grade_upheld, regrade_required, inconclusive, and cancelled. The Explorer contract link shows GradeAppealJudge at 0x3c52f485D67A8A4E411A63e7c6d88076Eb3db85a with matching deploy and resolve transactions, proving the app is backed by a real Intelligent Contract, not a mockup.
```

## Field 11 — Contract Link 1
```
https://explorer-studio.genlayer.com/address/0x3c52f485D67A8A4E411A63e7c6d88076Eb3db85a
```

## Field 12 — Website (wajib)
```
https://pras454.github.io/grade-appeal-desk/
```

## Field 13 — GitHub (repo baru unik)
```
https://github.com/Pras454/grade-appeal-desk
```

## Field 14 — Evidence wajib GitHub Repository (root repo baru unik)
```
https://github.com/Pras454/grade-appeal-desk
```

## Detail pendukung
Contract (Studionet 61999):
0x3c52f485D67A8A4E411A63e7c6d88076Eb3db85a
Deploy tx: 0x55ef625b8e2917e3729fd324147d87aea5f75d43341d969a01b84dd489d68db6
Resolve grade_raised tx: 0xd8a2270e6c6c37e0f4c7fac7ee16859145326b3f57a8041e315ad15be8369032
Resolve grade_upheld tx: 0xc8577c269a3b0e7b047c51a253924b77c536224337a3b03eff8aa9b5fcfe9d1d
Resolve regrade_required tx: 0x481c138d88c26608458a7df2ab7e977c2b9df8dad9b02ad8583a18aba808f5f3
Resolve inconclusive tx: 0xd533325db955ab20a3ce4da314954367793e07cde4ec27b8d8a29a653c069360
Cancel tx: 0x98f33ea4d6a2df97fbbd46f3d9ef8c5209cb9bf3abcd29a98eaf06603ae59d8a
Agent wallet: 0x7938801e593FFfab846179728591fcaaAE546fc6
Logo: logo.png 512x512, 11534 byte.

Kejujuran karya: produk baru domain sengketa nilai akademik (rubric + marking report) (kontrak GradeAppealJudge + frontend AppealDesk), bukan submit ulang WarrantyDesk/MilestoneDesk/PermitDesk/DeliveryProof/PriceGuard/AllergenMenu/RentalDeposit/TravelRefund. Bukti uji dokumen JSON contoh di repo sendiri, dinyatakan di README. AI assistance disclosed di Description.
