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
    intro: "Lulusan D3 Teknik Konversi Energi Politeknik Negeri Semarang yang terbiasa <strong>memimpin tim</strong>: <strong>Ketua Tim (4 anggota) PLN ICE 2025</strong>. Berpengalaman inspeksi boiler (NDT 168 tube) dan elektrikal kendaraan listrik, <strong>Juara 1 Endurance KMLI XIII</strong>.",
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
      images: [["assets/img/pln-ut.jpg", "Pengukuran ketebalan pipa boiler dengan Ultrasonic Testing"], ["assets/img/pln-tim.jpg", "Inspeksi tube boiler bersama tim"], ["assets/img/pln-pipa.jpg", "Area header dan sambungan tube boiler"], ["assets/img/pln-pltu.jpg", "PLTU Banten 3 Lontar, PLN Indonesia Power"], ["assets/img/certificates/magang-pln.jpg", "Sertifikat Praktik Kerja Lapangan"]],
      points: ["Assessment boiler Unit 2 PLTU Banten 3 Lontar: inspeksi, pengumpulan, dan analisis data kondisi.",
        "Penetrant Testing pada 168 tube boiler di area Penthouse dan Economizer Outlet Header.",
        "Ultrasonic Testing ketebalan dinding pipa sebagai dasar perhitungan sisa umur.",
        "Mengolah data inspeksi di Excel dan menyusun laporan temuan.",
        "Menerapkan prosedur K3 di area pembangkit berisiko tinggi."] },
    { type: "Organisasi", org: "Tim Mobil Listrik Green Peanut — Politeknik Negeri Semarang", role: "Staf Divisi Elektrikal · Ketua Tim Proposal", period: "Jan 2024 – Jan 2026",
      images: [["assets/img/tim-greenpeanut.jpg", "Tim Mobil Listrik Green Peanut"], ["assets/img/plnice25-tim.jpg", "Tim Green Peanut, PLN ICE 2025"], ["assets/img/plnice24-tim.jpg", "Tim Green Peanut, PLN ICE 2024"], ["assets/img/certificates/organisasi-2425.jpg", "Sertifikat Staf Divisi Elektrikal 2024/2025"], ["assets/img/certificates/organisasi-2526.jpg", "Sertifikat Staf Divisi Elektrikal 2025/2026"]],
      points: ["Memimpin tim 4 anggota sebagai Ketua Tim penyusunan proposal sepeda motor drag listrik untuk PLN ICE 2025.",
        "Perawatan preventif sistem elektrikal sebelum dan sesudah lomba (baterai, motor, controller, wiring).",
        "Diagnosis dan perbaikan gangguan: panas berlebih, voltage drop, konektor longgar, komunikasi controller.",
        "Analisis data arus, tegangan, suhu, dan konsumsi energi kendaraan.",
        "Merancang dan merakit battery pack LiFePO4 48V 45Ah dan 76,8V 54Ah.",
        "Menangani kelistrikan sepeda motor hidrogen fuel cell (PLN ICE 2024).",
        "Bekerja dalam tim multidisiplin dengan jadwal lomba yang ketat hingga meraih Juara 1 Endurance KMLI XIII."] }
  ],

  projects: [
    { title: "Pembangkit Hibrida Surya & Air Hujan", category: "Tugas Akhir", art: "hybrid", size: "wide",
      summary: "Prototipe pembangkit listrik energi hibrida dengan Automatic Transfer Switch (ATS).",
      tech: ["Panel surya", "Tenaga air hujan", "ATS"],
      images: [["assets/img/ta-prototipe.jpg", "Prototipe pembangkit hibrida surya dan air hujan"], ["assets/img/ta-tim.jpg", "Pembuatan tugas akhir bersama tim dan dosen"]],
      details: ["Tugas akhir Diploma III Politeknik Negeri Semarang.", "ATS ditambahkan untuk meningkatkan performa sebagai penyedia energi listrik."] },
    { title: "Battery Pack LiFePO4", category: "Elektrikal", art: "battery", size: "",
      summary: "Perancangan dan perakitan dua battery pack untuk kendaraan listrik.",
      tech: ["LiFePO4", "Jikong BMS", "15S3P", "24S2P"], images: [],
      details: ["48V 45Ah — 15S3P, sel 3,2V 15Ah, Jikong BMS 100A.", "76,8V 54Ah — 24S2P, sel prismatik 3,2V 27Ah, Jikong BMS 120A."] },
    { title: "Kelistrikan Kendaraan Listrik Green Peanut", category: "Kendaraan Listrik", size: "tall",
      summary: "Perawatan, diagnosis, dan analisis performa sistem elektrikal kendaraan lomba.",
      tech: ["Multimeter", "Thermal gun", "Data logger", "Controller"],
      images: [["assets/img/rizki-ev.jpg", "Bersama gokart listrik Green Peanut — PLN ICE 2024"], ["assets/img/tim-greenpeanut.jpg", "Tim Mobil Listrik Green Peanut"], ["assets/img/plnice25-juara3.jpg", "Juara 3 Micro Car Rally — PLN ICE 2025"], ["assets/img/plnice25-tim.jpg", "Tim Green Peanut di PLN ICE 2025"], ["assets/img/plnice24-tim.jpg", "Tim Green Peanut di PLN ICE 2024"], ["assets/img/kmli-juara.jpg", "Juara 1 Endurance — KMLI XIII"], ["assets/img/kmli-balap.jpg", "Kendaraan lomba di KMLI XIII"]],
      details: ["Perawatan preventif sebelum dan sesudah lomba.", "Diagnosis gangguan hingga kendaraan siap beroperasi.", "Analisis arus, tegangan, suhu, dan konsumsi energi."] },
    { title: "Sepeda Motor Hidrogen Fuel Cell", category: "Energi Alternatif", art: "hydrogen", size: "",
      summary: "Sistem kelistrikan dari fuel cell ke baterai dan motor penggerak.",
      tech: ["Fuel cell", "Baterai", "Sistem keamanan"],
      images: [["assets/img/hidrogen-tim.jpg", "Tim rancang bangun sepeda motor hidrogen"], ["assets/img/certificates/hidrogen-plnice24.jpg", "Piagam Finalis 6 Besar PLN ICE 2024"]],
      details: ["Proyek PLN ICE 2024.", "Finalis 6 Besar kategori Rancang Bangun Sepeda Motor Hidrogen."] },
    { title: "Assessment Boiler PLTU Unit 2", category: "Inspeksi", size: "wide",
      summary: "Non-Destructive Testing pada 168 tube boiler dan perhitungan sisa umur pipa.",
      tech: ["Penetrant Testing", "Ultrasonic Testing", "Microsoft Excel"],
      pos: "50% 55%",
      images: [["assets/img/pln-ut.jpg", "Ultrasonic Testing ketebalan pipa boiler"], ["assets/img/pln-tim.jpg", "Inspeksi tube boiler bersama tim"], ["assets/img/pln-pipa.jpg", "Area header dan sambungan tube boiler"], ["assets/img/pln-pltu.jpg", "PLTU Banten 3 Lontar"]],
      details: ["Dikerjakan saat magang di PLTU Banten 3 Lontar (Agu – Sep 2025).", "Data inspeksi dirangkum menjadi laporan temuan untuk mendukung keputusan pemeliharaan."] },
    { title: "Sepeda Motor Drag Listrik", category: "Rancang Bangun", art: "drag", size: "",
      summary: "Proposal rancang bangun untuk PLN ICE 2025, sebagai ketua tim 4 anggota.",
      tech: ["Perancangan", "Proposal teknis", "Kepemimpinan tim"], images: [],
      details: ["Proposal Rancang Bangun Sepeda Motor Drag Listrik.", "Kompetisi PLN Innovation and Competition in Electricity 2025."] }
  ],

  // Kartu sorotan kepemimpinan di bagian Achievements
  leadership: [
    { icon: "crown", kicker: "Kepemimpinan · 2025", title: "Ketua Tim Proposal Drag Listrik, PLN ICE 2025", text: "Memimpin 4 anggota menyusun proposal rancang bangun sepeda motor drag listrik." },
    { icon: "users", kicker: "Kerja Tim · 2024–2025", title: "Tim Multidisiplin Green Peanut", text: "Bekerja dengan target waktu ketat hingga Juara 1 Endurance KMLI XIII dan Juara 3 Micro Car Rally PLN ICE 2025." }
  ],

  achievements: [
    { rank: "Juara 1", title: "Kategori Endurance", event: "Kompetisi Mobil Listrik Indonesia XIII, Politeknik Negeri Bandung", year: "2024", icon: "trophy",
      photos: [["assets/img/kmli-juara.jpg", "Juara 1 Endurance — KMLI XIII"], ["assets/img/kmli-balap.jpg", "Kendaraan lomba di KMLI XIII"], ["assets/img/certificates/kmli-juara.jpg", "Sertifikat Juara I Kategori Endurance"]] },
    { rank: "Juara 3", title: "Kategori Micro Car Rally", event: "PLN ICE, Institut Teknologi Sepuluh Nopember", year: "2025", icon: "medal",
      photos: [["assets/img/plnice25-juara3.jpg", "Juara 3 — PLN ICE 2025"], ["assets/img/plnice25-tim.jpg", "Tim Green Peanut, PLN ICE 2025"]] },
    { rank: "6 Besar", title: "Rancang Bangun Sepeda Motor Hidrogen", event: "PLN Innovation and Competition in Electricity", year: "2024", icon: "award",
      photos: [["assets/img/hidrogen-tim.jpg", "Tim rancang bangun sepeda motor hidrogen"], ["assets/img/certificates/hidrogen-plnice24.jpg", "Piagam Finalis 6 Besar"]] },
    { rank: "Peringkat 7", title: "Kategori Gokart Listrik", event: "PLN ICE, Sirkuit Internasional Sentul", year: "2024", icon: "car",
      photos: [["assets/img/plnice24-tim.jpg", "Tim Green Peanut di PLN ICE 2024"], ["assets/img/rizki-ev.jpg", "Gokart listrik Green Peanut"]] }
  ],

  // drive: ID file Google Drive (pastikan aksesnya "Siapa saja yang memiliki link").
  // image: opsional, taruh gambar di assets/img/certificates/ lalu isi path-nya.
  certificates: [
    { title: "Pelaksana Senior Pemeliharaan Boiler", group: "kompetensi", kind: "Sertifikat Kompetensi", issuer: "PT Sertifikasi Kompetensi Ketenagalistrikan", date: "Mei 2026 · berlaku hingga Mei 2029", drive: "", image: "assets/img/certificates/kompetensi.jpg" },
    { title: "Praktik Kerja Lapangan, Bidang Services", group: "magang", kind: "Magang", issuer: "PT PLN Indonesia Power, Unit Bisnis Pemeliharaan", date: "Agu – Sep 2025", drive: "", image: "assets/img/certificates/magang-pln.jpg" },
    { title: "Juara I Kategori Endurance", group: "lomba", kind: "Lomba", issuer: "Kompetisi Mobil Listrik Indonesia XIII, Politeknik Negeri Bandung", date: "28 Okt – 1 Nov 2024", drive: "", image: "assets/img/certificates/kmli-juara.jpg" },
    { title: "Peserta KMLI XIII", group: "lomba", kind: "Lomba", issuer: "Kompetisi Mobil Listrik Indonesia XIII, Politeknik Negeri Bandung", date: "28 Okt – 1 Nov 2024", drive: "", image: "assets/img/certificates/kmli-peserta.jpg" },
    { title: "Finalis 6 Besar Rancang Bangun Sepeda Motor Hidrogen", group: "lomba", kind: "Lomba", issuer: "PLN Innovation and Competition in Electricity (PLN ICE)", date: "10 Sep 2024", drive: "", image: "assets/img/certificates/hidrogen-plnice24.jpg" },
    { title: "Staf Divisi Elektrikal 2024/2025", group: "magang", kind: "Organisasi", issuer: "Tim Mobil Listrik Green Peanut, Politeknik Negeri Semarang", date: "21 Des 2024", drive: "", image: "assets/img/certificates/organisasi-2425.jpg" },
    { title: "Staf Divisi Elektrikal 2025/2026", group: "magang", kind: "Organisasi", issuer: "Tim Mobil Listrik Green Peanut, Politeknik Negeri Semarang", date: "24 Jan 2026", drive: "", image: "assets/img/certificates/organisasi-2526.jpg" },
    { title: "Teknologi Kendaraan Listrik pada Sektor Alat Berat", group: "kompetensi", kind: "Webinar", issuer: "PPSDM KEBTKE, Kementerian ESDM", date: "23 Mei 2025", drive: "1ItzLCTnNCVEaeQwDDR2urSFFW2iH1VgT", image: "assets/img/certificates/webinar-esdm.jpg" },
    { title: "Seminar Nasional K3 2026", group: "kompetensi", kind: "Seminar", issuer: "Universitas Diponegoro", date: "Jun 2026", drive: "1Zu8GLnPzXNWewPLVRmkBasiGfACe5UEA", image: "" },
    { title: "Mechanical Weekend of Technology 2024", group: "kompetensi", kind: "Seminar Nasional", issuer: "HM Teknik Mesin, Politeknik Negeri Semarang", date: "Nov 2024", drive: "1lLSgFQRUUby0pCHG1hz2A07ECVGxVZhS", image: "" }
  ],

  gallery: [
    { src: "assets/img/tim-greenpeanut.jpg", caption: "Tim Mobil Listrik Green Peanut, Politeknik Negeri Semarang", size: "g-wide" },
    { src: "assets/img/rizki-ev.jpg", caption: "Gokart listrik Green Peanut — PLN ICE 2024", size: "g-tall" },
    { src: "assets/img/pln-pltu.jpg", caption: "Magang di PLTU Banten 3 Lontar", size: "g-tall" },
    { src: "assets/img/pln-ut.jpg", caption: "Ultrasonic Testing pipa boiler", size: "" },
    { src: "assets/img/pln-tim.jpg", caption: "Inspeksi tube boiler bersama tim", size: "g-wide" },
    { src: "assets/img/plnice25-juara3.jpg", caption: "Juara 3 Micro Car Rally — PLN ICE 2025", size: "g-tall" },
    { src: "assets/img/plnice25-tim.jpg", caption: "Tim Green Peanut — PLN ICE 2025", size: "g-tall" },
    { src: "assets/img/plnice24-tim.jpg", caption: "Tim Green Peanut — PLN ICE 2024", size: "" },
    { src: "assets/img/kmli-juara.jpg", caption: "Juara 1 Endurance — KMLI XIII", size: "g-tall" },
    { src: "assets/img/kmli-balap.jpg", caption: "Persiapan kendaraan di KMLI XIII", size: "g-tall" },
    { src: "assets/img/hidrogen-tim.jpg", caption: "Rancang bangun sepeda motor hidrogen", size: "g-tall" },
    { src: "assets/img/ta-prototipe.jpg", caption: "Prototipe tugas akhir pembangkit hibrida", size: "g-tall" },
    { src: "assets/img/ta-tim.jpg", caption: "Pembuatan tugas akhir bersama tim dan dosen", size: "g-wide" }
    // Tambah foto: { src: "assets/img/nama-foto.jpg", caption: "Keterangan", size: "" }
  ]
};
