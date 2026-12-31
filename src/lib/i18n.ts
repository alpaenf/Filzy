export type Locale = "en" | "id";

export const translations = {
  en: {
    nav: {
      tools: "Tools",
      howItWorks: "How it runs",
      about: "About",
      browseTools: "Browse tools",
      menu: "Menu",
      closeMenu: "Close menu",
      toggleTheme: "Toggle color theme",
      switchLang: "Switch language",
    },
    hero: {
      headline1: "File tools that run",
      headline2: "in your browser",
      sub: "Compress, convert, merge, split, and inspect images, PDFs, Office files, and short videos locally without uploading your files.",
      exploreBtn: "Browse 20 tools",
      secondaryBtn: "Open Remove BG",
      facts: [
        { label: "Local processing", desc: "Your files are never uploaded to a server." },
        { label: "No account", desc: "Open any tool and run it directly." },
        { label: "Bundled or on-demand", desc: "PDF.js runs locally; AI and FFmpeg fetch assets once from CDN." },
      ],
    },
    tools: {
      sectionLabel: "Tool directory",
      heading1: "Pick a tool",
      heading2: "by task",
      sub: "Filter by file type or search by name. Every tool processes the files you drop directly in this tab.",
      searchPlaceholder: "Search tools (e.g. PDF, compress, GIF)...",
      searchLabel: "Search tools",
      clearSearch: "Clear search",
      openTool: "Open tool",
      allCategories: "All",
      emptyTitle: "No matching tools",
      emptyDesc: "Try another keyword or switch back to all categories.",
      categories: {
        image: "Image",
        pdf: "PDF",
        video: "Video",
        file: "File",
        ai: "ML",
      },
      items: {
        "image-compress": {
          title: "Compress & Resize Image",
          description: "Reduce image file size with max size, dimension, and quality controls for JPG, PNG, and WEBP.",
        },
        "image-convert": {
          title: "Convert Image Format",
          description: "Convert images between JPG, PNG, and WEBP using the browser canvas.",
        },
        "remove-bg": {
          title: "Remove Background",
          description: "Remove image backgrounds in the browser with an ONNX model downloaded once from CDN.",
        },
        "image-to-pdf": {
          title: "Image to PDF",
          description: "Combine JPG, PNG, or WEBP images into a PDF with page size, orientation, and margin settings.",
        },
        "pdf-to-image": {
          title: "PDF to Image",
          description: "Render PDF pages to JPEG or PNG images and download selected pages individually or as a ZIP.",
        },
        "pdf-merge": {
          title: "Merge PDF",
          description: "Combine multiple PDF files into one document and reorder items with up/down controls.",
        },
        "pdf-split": {
          title: "Split PDF",
          description: "Extract every page or custom page ranges from a PDF into a downloadable ZIP.",
        },
        "pdf-compress": {
          title: "Compress PDF",
          description: "Shrink PDFs either by repacking object streams or rasterizing pages to JPEG.",
        },
        "bulk-rename": {
          title: "Bulk Rename Files",
          description: "Apply prefix, suffix, find/replace, case changes, and numbering, then export as ZIP.",
        },
        "file-info": {
          title: "File Info & Unit Converter",
          description: "Inspect file metadata and image dimensions, and convert between B, KB, MB, GB, and TB.",
        },
        "video-to-gif": {
          title: "Video to GIF",
          description: "Convert short MP4, WebM, or MOV clips to animated GIF with FPS, width, and clip duration controls.",
        },
        "gif-to-video": {
          title: "GIF to Video",
          description: "Convert animated GIF files into MP4 or WebM videos using FFmpeg WebAssembly.",
        },
        "video-to-mp3": {
          title: "Video to MP3",
          description: "Extract the audio track from MP4, WebM, or MOV videos and save it as MP3.",
        },
        "pdf-to-word": {
          title: "PDF to Word",
          description: "Extract text page by page from a PDF into an editable .docx document.",
        },
        "word-to-pdf": {
          title: "Word to PDF",
          description: "Convert .docx text content into laid-out A4 PDF pages inside the browser.",
        },
        "ppt-to-pdf": {
          title: "PPT to PDF",
          description: "Extract text from .pptx slides into one PDF page per slide.",
        },
        "ppt-compress": {
          title: "Compress PPT",
          description: "Re-zip .pptx XML with level 9 DEFLATE and optionally remove embedded thumbnails.",
        },
        "qr-code": {
          title: "QR Code Generator",
          description: "Generate QR codes from URLs, text, email, phone, SMS, or WiFi strings and export PNG or SVG.",
        },
        "image-watermark": {
          title: "Image Watermark",
          description: "Overlay custom text watermarks with position, opacity, size, rotation, and color controls.",
        },
        "file-hash": {
          title: "File Hash Calculator",
          description: "Compute SHA-1, SHA-256, SHA-384, and SHA-512 checksums using the Web Crypto API.",
        },
      },
    },
    features: {
      sectionLabel: "How it runs",
      heading1: "What happens to your files",
      heading2: "inside Filzy",
      sub: "No backend upload endpoints exist in this app. Here is how each group of tools actually works.",
      items: [
        {
          title: "Pure browser processing",
          description: "Image, PDF, Office, rename, hash, and QR tools run inside your tab using Canvas, pdf-lib, JSZip, Mammoth, docx, and Web Crypto.",
        },
        {
          title: "Bundled PDF.js worker",
          description: "PDF rendering and text extraction load their worker directly from the app bundle with no external CDN request.",
        },
        {
          title: "On-demand WASM runtimes",
          description: "Video tools fetch @ffmpeg/core from jsDelivr on first use, and Remove Background downloads its ONNX model on first run. Files still stay on your device.",
        },
        {
          title: "Batch ready",
          description: "Drop multiple files in image compression, conversion, watermarking, PDF merge, bulk rename, and hash tools.",
        },
      ],
    },
    about: {
      sectionLabel: "About Filzy",
      heading1: "Built for quick file tasks",
      heading2: "without uploading",
      p1: "Filzy groups 20 client-side utilities under one interface so you do not have to upload personal documents or images to third-party conversion sites.",
      p2: "Keep in mind that browser-based conversion has trade-offs: PDF to Word and Word to PDF focus on plain text rather than complex tables, and first-time FFmpeg or background-removal runs take time to download their runtime assets.",
      p3built: "Built with Next.js 16, React 19, and libraries including",
      facts: [
        { value: "20", label: "Browser tools" },
        { value: "0", label: "Upload API routes" },
      ],
    },
    footer: {
      privacy: "All file processing runs in your browser.",
      privacyHighlight: "No files are uploaded by Filzy.",
      copyright: "Client-side file utilities.",
      backToTools: "Tools",
      howItWorks: "How it runs",
      about: "About",
    },
    dropzone: {
      or: "or click to browse",
      dragActive: "Release to add files",
    },
    common: {
      download: "Download",
      downloadAll: "Download All",
      remove: "Remove",
      retry: "Retry",
      cancel: "Cancel",
      processing: "Processing...",
      done: "Done",
      error: "Error",
      selectAll: "Select all",
      deselectAll: "Deselect all",
      selected: "selected",
      back: "Back to all tools",
    },
  },

  id: {
    nav: {
      tools: "Alat",
      howItWorks: "Cara kerja",
      about: "Tentang",
      browseTools: "Lihat alat",
      menu: "Menu",
      closeMenu: "Tutup menu",
      toggleTheme: "Ganti tema warna",
      switchLang: "Ganti bahasa",
    },
    hero: {
      headline1: "Alat file yang berjalan",
      headline2: "langsung di browser",
      sub: "Kompres, konversi, gabung, pisah, dan periksa gambar, PDF, dokumen Office, serta video pendek secara lokal tanpa mengunggah file ke server.",
      exploreBtn: "Lihat 20 alat",
      secondaryBtn: "Buka Hapus BG",
      facts: [
        { label: "Proses lokal", desc: "File tidak diunggah ke server mana pun." },
        { label: "Tanpa akun", desc: "Buka alat lalu langsung pakai." },
        { label: "Bundel & on-demand", desc: "PDF.js berjalan lokal; AI dan FFmpeg mengunduh runtime sekali dari CDN." },
      ],
    },
    tools: {
      sectionLabel: "Daftar alat",
      heading1: "Pilih alat",
      heading2: "sesuai kebutuhan",
      sub: "Saring menurut jenis file atau cari berdasarkan nama. Semua alat memproses file langsung di tab ini.",
      searchPlaceholder: "Cari alat (mis. PDF, kompres, GIF)...",
      searchLabel: "Cari alat",
      clearSearch: "Hapus pencarian",
      openTool: "Buka alat",
      allCategories: "Semua",
      emptyTitle: "Tidak ada alat yang cocok",
      emptyDesc: "Coba kata kunci lain atau kembali ke semua kategori.",
      categories: {
        image: "Gambar",
        pdf: "PDF",
        video: "Video",
        file: "File",
        ai: "ML",
      },
      items: {
        "image-compress": {
          title: "Kompres & Resize Gambar",
          description: "Kecilkan ukuran file gambar dengan kontrol batas ukuran, dimensi, dan kualitas untuk JPG, PNG, dan WEBP.",
        },
        "image-convert": {
          title: "Konversi Format Gambar",
          description: "Ubah format gambar antara JPG, PNG, dan WEBP menggunakan canvas browser.",
        },
        "remove-bg": {
          title: "Hapus Latar Belakang",
          description: "Hapus latar belakang gambar di browser memakai model ONNX yang diunduh sekali dari CDN.",
        },
        "image-to-pdf": {
          title: "Gambar ke PDF",
          description: "Gabungkan gambar JPG, PNG, atau WEBP menjadi PDF dengan pengaturan ukuran, orientasi, dan margin.",
        },
        "pdf-to-image": {
          title: "PDF ke Gambar",
          description: "Render halaman PDF ke gambar JPEG atau PNG lalu unduh satu per satu atau sebagai ZIP.",
        },
        "pdf-merge": {
          title: "Gabung PDF",
          description: "Gabungkan beberapa file PDF menjadi satu dan atur urutannya dengan tombol naik/turun.",
        },
        "pdf-split": {
          title: "Pisah PDF",
          description: "Pisahkan semua halaman atau rentang halaman tertentu dari PDF ke file ZIP.",
        },
        "pdf-compress": {
          title: "Kompres PDF",
          description: "Kecilkan ukuran PDF dengan repack object stream atau rasterisasi halaman ke JPEG.",
        },
        "bulk-rename": {
          title: "Ganti Nama Massal",
          description: "Terapkan awalan, akhiran, cari/ganti, format huruf, dan nomor urut, lalu unduh sebagai ZIP.",
        },
        "file-info": {
          title: "Info File & Konverter Satuan",
          description: "Lihat metadata file serta dimensi gambar, dan konversi satuan B, KB, MB, GB, dan TB.",
        },
        "video-to-gif": {
          title: "Video ke GIF",
          description: "Ubah klip pendek MP4, WebM, atau MOV menjadi GIF animasi dengan kontrol FPS, lebar, dan durasi.",
        },
        "gif-to-video": {
          title: "GIF ke Video",
          description: "Ubah file GIF animasi menjadi video MP4 atau WebM dengan FFmpeg WebAssembly.",
        },
        "video-to-mp3": {
          title: "Video ke MP3",
          description: "Ekstrak trek audio dari video MP4, WebM, atau MOV lalu simpan sebagai MP3.",
        },
        "pdf-to-word": {
          title: "PDF ke Word",
          description: "Ekstrak teks per halaman dari PDF menjadi dokumen .docx yang dapat diedit.",
        },
        "word-to-pdf": {
          title: "Word ke PDF",
          description: "Konversi teks dari dokumen .docx ke halaman PDF ukuran A4 langsung di browser.",
        },
        "ppt-to-pdf": {
          title: "PPT ke PDF",
          description: "Ekstrak teks dari slide .pptx menjadi satu halaman PDF per slide.",
        },
        "ppt-compress": {
          title: "Kompres PPT",
          description: "Kompres ulang XML di dalam .pptx dengan DEFLATE level 9 dan opsi hapus thumbnail.",
        },
        "qr-code": {
          title: "Generator Kode QR",
          description: "Buat kode QR dari URL, teks, email, telepon, SMS, atau WiFi lalu unduh sebagai PNG atau SVG.",
        },
        "image-watermark": {
          title: "Watermark Gambar",
          description: "Tambahkan watermark teks kustom dengan kontrol posisi, opasitas, ukuran, rotasi, dan warna.",
        },
        "file-hash": {
          title: "Kalkulator Hash File",
          description: "Hitung checksum SHA-1, SHA-256, SHA-384, dan SHA-512 memakai Web Crypto API.",
        },
      },
    },
    features: {
      sectionLabel: "Cara kerja",
      heading1: "Apa yang terjadi pada file",
      heading2: "di dalam Filzy",
      sub: "Aplikasi ini tidak memiliki endpoint upload server. Begini cara tiap kelompok alat bekerja.",
      items: [
        {
          title: "Proses murni di browser",
          description: "Alat gambar, PDF, Office, rename, hash, dan QR berjalan di tab memakai Canvas, pdf-lib, JSZip, Mammoth, docx, dan Web Crypto.",
        },
        {
          title: "Worker PDF.js dibundel lokal",
          description: "Render dan ekstraksi teks PDF memuat worker langsung dari bundle aplikasi tanpa request CDN eksternal.",
        },
        {
          title: "Runtime WASM saat dibutuhkan",
          description: "Alat video mengambil @ffmpeg/core dari jsDelivr pada pemakaian pertama, dan Hapus Latar Belakang mengunduh model ONNX saat pertama kali dipakai. File tetap berada di perangkatmu.",
        },
        {
          title: "Mendukung banyak file",
          description: "Tarik banyak file sekaligus pada kompresi gambar, konversi, watermark, gabung PDF, ganti nama massal, dan hash file.",
        },
      ],
    },
    about: {
      sectionLabel: "Tentang Filzy",
      heading1: "Untuk olah file cepat",
      heading2: "tanpa unggah ke server",
      p1: "Filzy menyatukan 20 utilitas sisi klien dalam satu antarmuka agar dokumen dan gambar pribadimu tidak perlu diunggah ke situs konversi pihak ketiga.",
      p2: "Perlu diingat batasannya: PDF ke Word dan Word ke PDF berfokus pada teks polos bukan tabel kompleks, serta pemakaian pertama FFmpeg dan hapus latar belakang butuh waktu untuk mengunduh aset runtime.",
      p3built: "Dibangun dengan Next.js 16, React 19, dan library seperti",
      facts: [
        { value: "20", label: "Alat di browser" },
        { value: "0", label: "Endpoint upload" },
      ],
    },
    footer: {
      privacy: "Semua pemrosesan file berjalan di browser.",
      privacyHighlight: "Filzy tidak mengunggah file ke server.",
      copyright: "Utilitas file sisi klien.",
      backToTools: "Alat",
      howItWorks: "Cara kerja",
      about: "Tentang",
    },
    dropzone: {
      or: "atau klik untuk memilih file",
      dragActive: "Lepaskan untuk menambah file",
    },
    common: {
      download: "Unduh",
      downloadAll: "Unduh Semua",
      remove: "Hapus",
      retry: "Coba Lagi",
      cancel: "Batal",
      processing: "Memproses...",
      done: "Selesai",
      error: "Error",
      selectAll: "Pilih semua",
      deselectAll: "Batalkan semua",
      selected: "dipilih",
      back: "Kembali ke semua alat",
    },
  },
} as const;

type Stringify<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
  ? readonly Stringify<U>[]
  : T extends object
  ? { [K in keyof T]: Stringify<T[K]> }
  : T;

export type Translations = Stringify<typeof translations.en>;
