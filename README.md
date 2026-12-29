# Tripo 3D Downloader

<p align="center">
  <img src="a.png" alt="Tripo 3D Downloader UI" width="380">
</p>

<p align="center">
  <strong>Tampermonkey userscript untuk mendeteksi dan mengunduh model 3D langsung dari Tripo Studio.</strong><br>
  <strong>Tampermonkey userscript to detect and download 3D models directly from Tripo Studio.</strong>
</p>

<p align="center">
  <a href="#bahasa-indonesia">Bahasa Indonesia</a> •
  <a href="#english">English</a>
</p>

---

## Bahasa Indonesia

Userscript **Tripo 3D Downloader** (`v1.9`) menambahkan panel mengambang bergaya *dark glassmorphism* di pojok kanan bawah [Tripo Studio](https://studio.tripo3d.ai/) untuk mencari, memfilter, dan mengunduh file model 3D yang benar-benar sudah dimuat oleh browser.

### Fitur

- **Deteksi resource nyata** — Membaca entri jaringan browser (`performance.getEntriesByType('resource')`) tanpa menebak atau memodifikasi URL.
- **Format yang didukung** — `GLB`, `GLTF`, `OBJ`, `FBX`, `STL`, `USDZ`, dan `PLY` (hanya menampilkan format yang benar-benar terdeteksi di halaman).
- **Penyaringan & pemeringkatan otomatis** — Mengabaikan file placeholder/loading/preset/dummy/sample serta memprioritaskan URL model dari `tripo-data` dan pola UUID/hash.
- **Pemilihan kandidat model** — Menampilkan hingga 12 kandidat model unik saat lebih dari satu model terdeteksi.
- **Unduh satuan atau massal** — Unduh format yang dipilih melalui tombol **Unduh**, atau unduh seluruh model unik yang terdeteksi sekaligus melalui tombol **Semua**.
- **Fallback unduhan berlapis** — Menggunakan `fetch()` dengan kredensial → `GM_xmlhttpRequest` (lintas origin) → tautan unduhan browser langsung.
- **UI ringan & responsif** — Dropdown kustom dengan dukungan navigasi keyboard (`ArrowUp`, `ArrowDown`, `Enter`, `Space`, `Escape`), indikator *loading*, dan notifikasi *toast*.

### Cara Instalasi

1. Pasang ekstensi manajer userscript seperti [Tampermonkey](https://www.tampermonkey.net/) di browser Anda.
2. Buat script baru di dashboard Tampermonkey.
3. Salin seluruh isi file [`script.js`](script.js) dan tempelkan ke editor Tampermonkey.
4. Simpan script (`Ctrl + S` / `Cmd + S`).

### Cara Penggunaan

1. Buka [https://studio.tripo3d.ai/](https://studio.tripo3d.ai/) dan tunggu hingga model 3D selesai dimuat di halaman.
2. Klik tombol **Cari Model 3D** di pojok kanan bawah.
3. Jika model terdeteksi, panel **Model siap** akan terbuka:
   - Pilih kandidat model (jika lebih dari satu terdeteksi).
   - Pilih format yang tersedia pada dropdown **Format terdeteksi**.
   - Klik **Unduh** untuk mengunduh file dengan format terpilih.
   - Klik **Semua** untuk mengunduh semua URL model unik yang terdeteksi secara berurutan.
   - Klik **Perbarui Tangkapan** untuk menutup panel (lalu klik **Cari Model 3D** untuk memindai ulang), atau **Tutup** untuk menutup panel.

### Catatan

- Script hanya mengunduh file format yang sudah benar-benar dimuat oleh browser. Jika format lain (misalnya `FBX` atau `OBJ`) tidak muncul di dropdown, berarti halaman belum memuat resource dengan format tersebut.
- Saat **Unduh** diklik, script akan mengambil URL terbaru yang terdeteksi untuk format yang dipilih.
- Script membutuhkan izin `GM_xmlhttpRequest` (`@connect *`) sebagai *fallback* apabila unduhan melalui `fetch()` terhalang CORS.

### Informasi Script

| Properti | Nilai |
| --- | --- |
| Nama | Tripo 3D Downloader |
| Versi | `1.9` |
| Author | `pahmi-root` |
| Target Situs | `https://studio.tripo3d.ai/*` |
| File | `script.js` |

---

## English

**Tripo 3D Downloader** (`v1.9`) is a Tampermonkey userscript that adds a compact dark glassmorphism floating panel to the bottom-right corner of [Tripo Studio](https://studio.tripo3d.ai/), allowing you to detect, filter, and download 3D model files actually loaded by your browser.

### Features

- **Real resource detection** — Reads browser resource timing entries (`performance.getEntriesByType('resource')`) without guessing or deriving URLs.
- **Supported formats** — `GLB`, `GLTF`, `OBJ`, `FBX`, `STL`, `USDZ`, and `PLY` (only displays formats actually detected on the page).
- **Smart filtering & ranking** — Filters out placeholder/loading/preset/dummy/sample assets and prioritizes real model URLs from `tripo-data` and UUID/hash patterns.
- **Model candidate list** — Displays up to 12 unique candidate URLs when multiple models are detected.
- **Single or batch download** — Download the selected format with **Unduh** (Download), or sequentially download every unique detected model URL with **Semua** (All).
- **Layered download fallback** — Attempts `fetch()` with credentials → `GM_xmlhttpRequest` (cross-origin) → direct browser anchor download.
- **Lightweight, accessible UI** — Custom dropdown with keyboard navigation (`ArrowUp`, `ArrowDown`, `Enter`, `Space`, `Escape`), loading spinners, and toast notifications.

### Installation

1. Install a userscript manager extension such as [Tampermonkey](https://www.tampermonkey.net/) in your browser.
2. Create a new script from the Tampermonkey dashboard.
3. Copy the full contents of [`script.js`](script.js) and paste it into the editor.
4. Save the script (`Ctrl + S` / `Cmd + S`).

### Usage

1. Open [https://studio.tripo3d.ai/](https://studio.tripo3d.ai/) and wait for your 3D model to finish loading.
2. Click **Cari Model 3D** (*Find 3D Model*) in the bottom-right corner.
3. When a model is found, the **Model siap** (*Model ready*) panel appears:
   - Pick a model candidate if more than one is listed.
   - Choose an available format from the **Format terdeteksi** (*Detected format*) dropdown.
   - Click **Unduh** (*Download*) to download the selected format.
   - Click **Semua** (*All*) to download all unique detected model URLs sequentially.
   - Click **Perbarui Tangkapan** (*Refresh Capture*) to close the panel (then click **Cari Model 3D** to re-scan), or **Tutup** (*Close*) to dismiss the panel.

### Notes

- The script only downloads formats that the browser has actually loaded. If a format (e.g., `FBX` or `OBJ`) is not shown in the dropdown, the page has not loaded a resource in that format yet.
- Clicking **Unduh** (*Download*) grabs the most recently detected URL matching the selected format.
- `GM_xmlhttpRequest` (`@connect *`) is used as a fallback if standard `fetch()` requests are blocked by CORS.

### Script Info

| Property | Value |
| --- | --- |
| Name | Tripo 3D Downloader |
| Version | `1.9` |
| Author | `pahmi-root` |
| Match | `https://studio.tripo3d.ai/*` |
| File | `script.js` |
