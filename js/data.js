/*
 * DATA PORTOFOLIO — edit file ini saja untuk memperbarui isi website.
 * Cari teks "ISI:" untuk bagian yang masih menunggu data.
 */
window.PORTFOLIO = {
  profile: {
    name: "Mohamad Rizki Firdous",
    initials: "MRF",
    status: "Open to Work",
    roleLabel: "Teknik Konversi Energi",
    roles: ["Team Leader", "Inspeksi & Pemeliharaan", "Elektrikal Kendaraan Listrik", "Non-Destructive Testing"],
    intro: "Lulusan D3 Teknik Konversi Energi Politeknik Negeri Semarang yang terbiasa <strong>memimpin tim</strong>: <strong>Ketua Seminar Nasional TechComFest 2026</strong> dan <strong>Ketua Tim PLN ICE 2025</strong>. Berpengalaman inspeksi boiler (NDT 168 tube) dan elektrikal kendaraan listrik, <strong>Juara 1 Endurance KMLI XIII</strong>.",
    location: "Semarang, Indonesia",
    gpa: "3,38",
    toeic: "615",
    cv: "assets/cv/CV_Mohamad_Rizki_Firdous.pdf"
  },

  contact: {
    email: "mrizkifdss@gmail.com",
    linkedin: "https://www.linkedin.com/in/mohamadrizkifirdous",
    instagram: "",   // ISI: tautan Instagram, mis. "https://instagram.com/username"
    github: "",      // ISI: tautan GitHub, mis. "https://github.com/username"
    whatsapp: ""     // Opsional. Dikosongkan agar nomor HP tidak tampil publik.
  },

  about: {
    lead: "Saya terbiasa memimpin tim dan senang mencari tahu mengapa sebuah peralatan tidak bekerja sebagaimana mestinya, lalu membuatnya siap beroperasi kembali.",
    text: "Magang di PT PLN Indonesia Power memberi saya pengalaman Non-Destructive Testing pada boiler. Dua tahun di Divisi Elektrikal Tim Mobil Listrik Green Peanut melatih saya merawat sistem elektrikal kendaraan, merakit battery pack, dan bekerja dalam tim multidisiplin dengan target waktu ketat.",
    interests: ["Pemeliharaan & inspeksi", "Konversi energi", "Kendaraan listrik", "Battery pack & BMS"],
    character: ["Berjiwa pemimpin", "Teliti dan cermat", "Kerja sama tim", "Analitis", "Sadar K3"],
    leadership: [
      "<b>Ketua Seminar Nasional</b> TechComFest 2026",
      "<b>Ketua Tim (4 anggota)</b> penyusunan proposal sepeda motor drag listrik, PLN ICE 2025",
      "Bekerja dalam <b>tim multidisiplin</b> dengan target waktu ketat hingga <b>Juara 1 Endurance</b> nasional (KMLI XIII)"
    ],
    goal: "Berkarier di bidang pemeliharaan dan inspeksi peralatan energi dengan kemampuan memimpin tim, serta terus berkembang dalam teknologi kendaraan listrik."
  },

  education: [{
    school: "Politeknik Negeri Semarang",
    degree: "Diploma III (A.Md.T.) — Teknik Konversi Energi, Jurusan Teknik Mesin",
    period: "Agu 2023 – Agu 2026",
    thesis: "Pembuatan Prototipe Pembangkit Listrik Energi Hibrida Tenaga Surya dan Air Hujan dengan Menambahkan ATS untuk Meningkatkan Performa sebagai Penyedia Energi Listrik.",
    courses: ["Mesin Termal", "Mesin Fluida", "Perawatan Mesin Pembangkit", "Sistem Perpipaan", "Perpindahan Panas", "Sistem Kontrol", "Sistem PLTA", "Pembangkit Tenaga Alternatif", "Transmisi & Distribusi Energi", "K3 & Hukum Ketenagakerjaan"]
  }],

  skills: [
    { title: "Inspeksi & Pemeliharaan", icon: "scan-search", tone: "navy", items: [
      ["search-check", "Inspeksi peralatan"], ["wrench", "Pemeliharaan preventif & korektif"], ["flame", "Inspeksi boiler & sisa umur"], ["gauge", "NDT: Penetrant & Ultrasonic Testing"], ["shield-check", "Pengetahuan dasar K3"]] },
    { title: "Elektrikal & Battery", icon: "zap", tone: "royal", items: [
      ["activity", "Troubleshooting elektrikal"], ["battery-charging", "Perakitan battery pack LiFePO4"], ["cpu", "Integrasi BMS"]] },
    { title: "Software & Tools", icon: "cpu", tone: "light", items: [
      ["file-spreadsheet", "Microsoft Excel"], ["file-text", "Microsoft Word"], ["presentation", "Microsoft PowerPoint"], ["gauge", "Multimeter"], ["thermometer", "Thermal gun"], ["database", "Data logger"]] },
    { title: "Soft Skills", icon: "users", tone: "white", items: [
      ["crown", "Kepemimpinan tim"], ["users", "Koordinasi & kepanitiaan"], ["message-circle", "Kerja sama & komunikasi"], ["puzzle", "Pemecahan masalah"], ["clock", "Bekerja dengan target waktu"], ["search-check", "Teliti dan cermat"]] },
    { title: "Bahasa", icon: "languages", tone: "sun", items: [
      ["message-circle", "Indonesia — Native"], ["message-circle", "Inggris — Working proficiency (TOEIC 615)"]] }
  ],

  experience: [
    { type: "Magang", org: "PT PLN Indonesia Power — Unit Bisnis Pemeliharaan (UBP Banten 3 Lontar)", role: "Magang Mekanik / Inspeksi", period: "Agu – Sep 2025",
      image: "assets/img/rizki-pln-crop.jpg",
      points: ["Assessment boiler Unit 2 PLTU Banten 3 Lontar: inspeksi, pengumpulan, dan analisis data kondisi.",
        "Penetrant Testing pada 168 tube boiler di area Penthouse dan Economizer Outlet Header.",
        "Ultrasonic Testing ketebalan dinding pipa sebagai dasar perhitungan sisa umur.",
        "Mengolah data inspeksi di Excel dan menyusun laporan temuan.",
        "Menerapkan prosedur K3 di area pembangkit berisiko tinggi."] },
    { type: "Organisasi", org: "Tim Mobil Listrik Green Peanut — Politeknik Negeri Semarang", role: "Staf Divisi Elektrikal · Ketua Tim Proposal", period: "Jan 2024 – Jan 2026",
      image: "assets/img/tim-greenpeanut.jpg",
      points: ["Memimpin tim 4 anggota sebagai Ketua Tim penyusunan proposal sepeda motor drag listrik untuk PLN ICE 2025.",
        "Perawatan preventif sistem elektrikal sebelum dan sesudah lomba (baterai, motor, controller, wiring).",
        "Diagnosis dan perbaikan gangguan: panas berlebih, voltage drop, konektor longgar, komunikasi controller.",
        "Analisis data arus, tegangan, suhu, dan konsumsi energi kendaraan.",
        "Merancang dan merakit battery pack LiFePO4 48V 45Ah dan 76,8V 54Ah.",
        "Menangani kelistrikan sepeda motor hidrogen fuel cell (PLN ICE 2024).",
        "Bekerja dalam tim multidisiplin dengan jadwal lomba yang ketat hingga meraih Juara 1 Endurance KMLI XIII."] },
    { type: "Kepanitiaan", org: "TechComFest 2026", role: "Ketua Seminar Nasional", period: "2026",
      image: "",   // ISI: foto dokumentasi, mis. "assets/img/techcomfest.jpg"
      points: ["Memimpin pelaksanaan Seminar Nasional TechComFest 2026."] /* ISI: tambahkan tema, jumlah peserta, dan tanggung jawab */ }
  ],

  projects: [
    { title: "Pembangkit Hibrida Surya & Air Hujan", category: "Tugas Akhir", art: "hybrid", size: "wide",
      summary: "Prototipe pembangkit listrik energi hibrida dengan Automatic Transfer Switch (ATS).",
      tech: ["Panel surya", "Tenaga air hujan", "ATS"], images: [],
      details: ["Tugas akhir Diploma III Politeknik Negeri Semarang.", "ATS ditambahkan untuk meningkatkan performa sebagai penyedia energi listrik."] },
    { title: "Battery Pack LiFePO4", category: "Elektrikal", art: "battery", size: "",
      summary: "Perancangan dan perakitan dua battery pack untuk kendaraan listrik.",
      tech: ["LiFePO4", "Jikong BMS", "15S3P", "24S2P"], images: [],
      details: ["48V 45Ah — 15S3P, sel 3,2V 15Ah, Jikong BMS 100A.", "76,8V 54Ah — 24S2P, sel prismatik 3,2V 27Ah, Jikong BMS 120A."] },
    { title: "Kelistrikan Kendaraan Listrik Green Peanut", category: "Kendaraan Listrik", size: "tall",
      summary: "Perawatan, diagnosis, dan analisis performa sistem elektrikal kendaraan lomba.",
      tech: ["Multimeter", "Thermal gun", "Data logger", "Controller"],
      images: [["assets/img/rizki-ev.jpg", "Bersama gokart listrik Green Peanut — PLN ICE 2024"], ["assets/img/tim-greenpeanut.jpg", "Tim Mobil Listrik Green Peanut"]],
      details: ["Perawatan preventif sebelum dan sesudah lomba.", "Diagnosis gangguan hingga kendaraan siap beroperasi.", "Analisis arus, tegangan, suhu, dan konsumsi energi."] },
    { title: "Sepeda Motor Hidrogen Fuel Cell", category: "Energi Alternatif", art: "hydrogen", size: "",
      summary: "Sistem kelistrikan dari fuel cell ke baterai dan motor penggerak.",
      tech: ["Fuel cell", "Baterai", "Sistem keamanan"], images: [],
      details: ["Proyek PLN ICE 2024.", "Finalis 6 Besar kategori Rancang Bangun Sepeda Motor Hidrogen."] },
    { title: "Assessment Boiler PLTU Unit 2", category: "Inspeksi", size: "wide",
      summary: "Non-Destructive Testing pada 168 tube boiler dan perhitungan sisa umur pipa.",
      tech: ["Penetrant Testing", "Ultrasonic Testing", "Microsoft Excel"],
      pos: "50% 56%",
      images: [["assets/img/rizki-pln.jpg", "Magang di PT PLN Indonesia Power — Unit Bisnis Pemeliharaan"]],
      details: ["Dikerjakan saat magang di PLTU Banten 3 Lontar (Agu – Sep 2025).", "Data inspeksi dirangkum menjadi laporan temuan untuk mendukung keputusan pemeliharaan."] },
    { title: "Sepeda Motor Drag Listrik", category: "Rancang Bangun", art: "drag", size: "",
      summary: "Proposal rancang bangun untuk PLN ICE 2025, sebagai ketua tim 4 anggota.",
      tech: ["Perancangan", "Proposal teknis", "Kepemimpinan tim"], images: [],
      details: ["Proposal Rancang Bangun Sepeda Motor Drag Listrik.", "Kompetisi PLN Innovation and Competition in Electricity 2025."] }
  ],

  // Kartu sorotan kepemimpinan di bagian Achievements
  leadership: [
    { icon: "crown", kicker: "Kepemimpinan · 2026", title: "Ketua Seminar Nasional TechComFest 2026", text: "Memimpin pelaksanaan Seminar Nasional TechComFest 2026." },   // ISI: tambahkan jumlah peserta/panitia bila ada
    { icon: "users", kicker: "Kepemimpinan · 2025", title: "Ketua Tim Proposal Drag Listrik, PLN ICE 2025", text: "Memimpin 4 anggota menyusun proposal rancang bangun sepeda motor drag listrik." }
  ],

  achievements: [
    { rank: "Juara 1", title: "Kategori Endurance", event: "Kompetisi Mobil Listrik Indonesia XIII, Politeknik Negeri Bandung", year: "2024", icon: "trophy" },
    { rank: "Juara 3", title: "Kategori Micro Car Rally", event: "PLN ICE, Institut Teknologi Sepuluh Nopember", year: "2025", icon: "medal" },
    { rank: "6 Besar", title: "Rancang Bangun Sepeda Motor Hidrogen", event: "PLN Innovation and Competition in Electricity", year: "2024", icon: "award" },
    { rank: "Peringkat 7", title: "Kategori Gokart Listrik", event: "PLN ICE, Sirkuit Internasional Sentul", year: "2024", icon: "car" }
  ],

  // drive: ID file Google Drive (pastikan aksesnya "Siapa saja yang memiliki link").
  // image: opsional, taruh gambar di assets/img/certificates/ lalu isi path-nya.
  certificates: [
    { title: "Pelaksana Senior Pemeliharaan Boiler", group: "kompetensi", kind: "Sertifikat Kompetensi", issuer: "PT Sertifikasi Kompetensi Ketenagalistrikan", date: "Mei 2026 · berlaku hingga Mei 2029", drive: "17b9EKGMw3LiBEcViDUcJNghN55gVRVzX", image: "" },
    { title: "Seminar Nasional K3 2026", group: "kompetensi", kind: "Seminar", issuer: "Universitas Diponegoro", date: "Jun 2026", drive: "1Zu8GLnPzXNWewPLVRmkBasiGfACe5UEA", image: "" },
    { title: "Teknologi Kendaraan Listrik pada Sektor Alat Berat", group: "kompetensi", kind: "Webinar", issuer: "PPSDM KEBTKE, Kementerian ESDM", date: "Mei 2025", drive: "1ItzLCTnNCVEaeQwDDR2urSFFW2iH1VgT", image: "" },
    { title: "Mechanical Weekend of Technology 2024", group: "kompetensi", kind: "Seminar Nasional", issuer: "HM Teknik Mesin, Politeknik Negeri Semarang", date: "Nov 2024", drive: "1lLSgFQRUUby0pCHG1hz2A07ECVGxVZhS", image: "" },
    { title: "Ketua Seminar Nasional TechComFest 2026", group: "panitia", kind: "Kepanitiaan", issuer: "TechComFest", date: "2026", drive: "", image: "" }
  ],

  gallery: [
    { src: "assets/img/tim-greenpeanut.jpg", caption: "Tim Mobil Listrik Green Peanut, Politeknik Negeri Semarang", size: "g-wide" },
    { src: "assets/img/rizki-ev.jpg", caption: "Gokart listrik Green Peanut — PLN ICE 2024", size: "g-tall" },
    { src: "assets/img/rizki-pln.jpg", caption: "Magang di PT PLN Indonesia Power", size: "g-tall" },
    { src: "", caption: "Dokumentasi TechComFest 2026 — menyusul", size: "g-wide" } // ISI: isi src dengan path foto
    // Tambah foto: { src: "assets/img/nama-foto.jpg", caption: "Keterangan", size: "" }
  ]
};
