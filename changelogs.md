# Catatan perubahan VieUnicorn Acode

## 1.8.1 — Perbaikan akses berkas dan bahasa Console
- Memperbaiki penggunaan API sistem berkas Acode: handle `fsOperation` kini ditunggu sebelum `readFile()` / `writeFile()` dipanggil.
- Menambahkan fallback ke `acode.fsOperation`, `acode.require('fsOperation')`, dan `acode.require('fs')`.
- Menyamakan jalur baca file impor, aset runtime, compiler cache, serta penulisan cache.
- Menambahkan pemeriksaan handle dan pesan galat yang bisa dipahami.
- Mengubah label diagnostik dan pesan galat umum ke Bahasa Indonesia santai.
- Mempertahankan tata letak dan CSS Console/editor.

## 1.8.0 — Offline Full Runtime
- Membundel compiler ELF64 AArch64 statis, source compiler, 441 modul pustaka, dan fixture pengujian HTML 135.
- Mengunci runtime ke source repository commit `1bca92fe64ff06087b3db13b634b785c75bd457a`.
- Menambahkan manifest runtime berisi ukuran dan SHA-256 seluruh aset.
- Menghapus jalur unduh Git, `apk add`, dan pembukaan tab Terminal pada jalur Jalankan.
- Mengalihkan compile/run ke Acode Executor dengan output streaming, Stop, dan masukan interaktif.
- Menambahkan pemeriksaan cache, bootstrap dua generasi, pengujian bawaan, batas impor, dan perlindungan Run ganda.
- Status uji native perangkat: tetap perlu dikonfirmasi langsung di Android ARM64.

## 1.7.3 — Perbaikan pemanggilan shell Executor
- Memperbaiki pembungkusan skrip multi-baris pada Executor Alpine.
