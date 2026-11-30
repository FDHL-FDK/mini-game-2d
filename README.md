# Tunas (Skrining KPSP 4-6 Tahun)

Ini web buat bantu skrining perkembangan anak usia 48 sampai 72 bulan (sekitar 4-6 tahun) pakai standar KPSP. Jadi biar anak nggak bosan ditanya-tanya terus, sebagian tes yang cocok dibuat jadi mini-game 2D dengan suara panduan bahasa Indonesia, sedangkan tes fisik yang harus dilihat langsung (seperti berdiri satu kaki atau melompati kertas) diisi pendamping lewat form Ya/Tidak.

Begitu semua mini-game beres, form observasi langsung muncul. Setelah semua item terjawab, skor dan kategorinya (Sesuai, Meragukan, atau Penyimpangan) langsung keluar otomatis dan tersimpan di browser perangkat masing-masing.

## Cara jalanin di lokal

Nggak ada build step sama sekali karena semua pakai HTML, CSS, dan JS klasik. Kamu punya tiga pilihan buat buka di lokal:

1. Pakai Wrangler (paling mirip sama versi live di Cloudflare):
   ```bash
   npm run dev
   ```
2. Pakai server statis biasa, misalnya Python:
   ```bash
   python -m http.server 8080 --directory public
   ```
   Lalu buka `http://localhost:8080`.
3. Atau langsung klik dua kali file `public/index.html` di browser (tetap jalan lewat `file://`, cuma suara Web Speech API kadang lebih stabil kalau lewat `localhost`).

Buat ngecek semua file JS, CSS, dan HTML bebas dari error sintaks, komentar nyasar, atau karakter aneh:

```bash
npm run check
```

## Struktur foldernya

Semua aset web yang di-deploy ada di dalam `public/`, dan file JS/CSS-nya sengaja dipecah per bagian biar nggak numpuk di satu file raksasa:

- `public/index.html`: kerangka halaman utama dan urutan load script.
- `public/css/`: dibagi empat (`base.css`, `home.css`, `session.css`, `result.css`).
- `public/js/data/`: isi item KPSP asli (`domains.js`, `banks.js`, `groups/48.js` sampai `72.js`, dan `scoring.js` buat hitung usia serta skor).
- `public/js/games/`: engine mini-game (`core.js`) plus tiap gamenya (`stack.js`, `colors.js`, `longer.js`, `commands.js`, `quiz.js`, `draw.js`).
- `public/js/screens/`: tampilan tiap halaman (`home.js`, `guide.js`, `history.js`, `session.js`, `result.js`).
- `public/js/core.js`, `voice.js`, `app.js`: state, penyimpanan `localStorage`, suara panduan Web Speech + efek bunyi WebAudio, dan router sederhana.
- `public/_headers`: header keamanan dasar buat Cloudflare.
- `docs/sumber/`: file referensi `kpsp.pdf` dan `kpsp.txt`.
- `wrangler.jsonc` & `.github/workflows/deploy.yml`: config deploy ke Cloudflare Workers Static Assets.

## Deploy ke Cloudflare lewat GitHub Actions

Repo ini sudah dipasangin workflow otomatis di `.github/workflows/deploy.yml`. Tiap kali ada push ke branch `main`, GitHub Actions bakal jalanin `npm run check`, lalu deploy isi folder `public/` ke Cloudflare Workers via Wrangler (`tunas-kpsp`).

Yang perlu kamu siapin di GitHub repo (`Settings -> Secrets and variables -> Actions`):

1. `CLOUDFLARE_API_TOKEN`: buat API token di dashboard Cloudflare pakai template "Edit Cloudflare Workers".
2. `CLOUDFLARE_ACCOUNT_ID`: salin Account ID dari sidebar kanan halaman utama dashboard Cloudflare.

Kalau mau deploy manual langsung dari terminal juga bisa:

```bash
npx wrangler login
npm run deploy
```

## Catatan penting

- Item pertanyaan dan batas skor (9-10 YA = Sesuai, 7-8 YA = Meragukan, 6 atau kurang = Penyimpangan; khusus form 48 bulan totalnya memang 9 item) diambil dari buku panduan KPSP (Kemenkes RI / FK Unhas).
- Beberapa tes seperti menyusun 8 kubus dan menggambar diadaptasi ke layar sentuh/mouse, jadi kalau ada balok atau kertas beneran di rumah, tetap bagus buat dicoba langsung juga.
- Hasil dari web ini sifatnya alat bantu skrining awal, bukan diagnosis medis. Kalau hasilnya Meragukan atau Penyimpangan, atau kamu memang punya kekhawatiran soal tumbuh kembang anak, bawa catatannya ke puskesmas, posyandu, atau dokter anak.
- Semua data nama, tanggal lahir, dan riwayat skrining cuma disimpan di `localStorage` browser perangkat yang dipakai, nggak dikirim ke server mana pun.
