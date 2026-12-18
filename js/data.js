/**
 * ============================================================================
 * KONFIGURASI DATA PORTOFOLIO (js/data.js)
 * ============================================================================
 * Ubah isi objek PORTFOLIO_DATA di bawah ini sesuai dengan data diri,
 * pengalaman, projek, dan informasi kontak Anda.
 * Semua teks mendukung dua bahasa: 'id' (Indonesia) dan 'en' (English).
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Rian Fadila",
    initials: "RF",
    brandTag: "rian.dev",
    photo: "assets/profile.png",
    location: "Purwokerto, Indonesia",
    email: "rianfadila.tpm4@gmail.com",
    phone: "+62 889-5105-183",
    availability: {
      available: true,
      id: "Terbuka untuk Peluang Kerja & Kolaborasi",
      en: "Open to Work & Collaboration"
    },
    headline: {
      id: "Data Analyst",
      en: "Data Analyst"
    },
    summary: {
      id: "Saya membuat dashboard dan model prediksi untuk membantu tim mengambil keputusan. Di Telkomsat, dashboard Tableau yang saya buat memangkas waktu pelaporan bulanan hingga 30%.",
      en: "I build dashboards and forecasting models to help teams make decisions. At Telkomsat, my Tableau dashboard cut monthly reporting time by 30%."
    },
    personalDetails: [
      {
        label: { id: "Nama Lengkap", en: "Full Name" },
        value: { id: "Rian Fadila", en: "Rian Fadila" }
      },
      {
        label: { id: "Domisili", en: "Location" },
        value: { id: "Purwokerto, Indonesia", en: "Purwokerto, Indonesia" }
      },
      {
        label: { id: "Pendidikan", en: "Education" },
        value: { id: "S1 Teknik Informatika", en: "B.Sc. in Informatics Engineering" }
      },
      {
        label: { id: "Bahasa", en: "Languages" },
        value: { id: "Indonesia (Aktif), Inggris (Profesional)", en: "Indonesian (Native), English (Professional)" }
      },
      {
        label: { id: "Fokus Utama", en: "Core Focus" },
        value: { id: "Data Analysis & Data Science", en: "Data Analyst & Data Science" }
      },
      {
        label: { id: "Status", en: "Availability" },
        value: { id: "Full-time / Freelance", en: "Full-time / Freelance" }
      }
    ],
    stats: [
      {
        number: 1,
        suffix: "+",
        label: { id: "Tahun Pengalaman", en: "Years of Experience" }
      },
      {
        number: 18,
        suffix: "+",
        label: { id: "Proyek Selesai", en: "Projects Completed" }
      },
      {
        number: 12,
        suffix: "+",
        label: { id: "Klien & Tim", en: "Clients & Teams" }
      }
    ],
    socials: [
      { name: "GitHub", url: "https://github.com/rian20-ctr", icon: "github" },
      { name: "LinkedIn", url: "https://www.linkedin.com/in/rian-fadila", icon: "linkedin" },
      { name: "Instagram", url: "https://instagram.com/riannnnnfadila", icon: "instagram" }
    ]
  },

  skills: {
    categories: [
      { id: "all", label: { id: "Semua", en: "All" } },
      { id: "analysis", label: { id: "Analisis", en: "Analysis" } },
      { id: "platform", label: { id: "Platform Data", en: "Data Platforms" } },
      { id: "viz", label: { id: "Visualisasi", en: "Visualization" } }
    ],
    items: [
      { name: "Python", level: 95, category: "analysis" },
      { name: "Structured Query Language (SQL)", level: 88, category: "analysis" },
      { name: "Git & CI/CD", level: 88, category: "platform" },
      { name: "PostgreSQL & MongoDB", level: 80, category: "platform" },
      { name: "Microsoft Excel", level: 90, category: "analysis" },
      { name: "Tableau", level: 94, category: "viz" },
      { name: "Power BI", level: 85, category: "viz" },
      { name: "Microsoft Fabric", level: 86, category: "platform" },
    ]
  },
  experiences: [
    {
      id: "exp-1",
      type: "work",
      period: { id: " Juli 2025 – Agustus 2025", en: "July 2025 – Agustus 2025" },
      role: { id: "Data Analyst Intern", en: "Data Analyst Intern" },
      company: "PT Telkom Satelit Indonesia",
      location: { id: "Bogor", en: "Bogor" },
      summary: {
        id: "Memimpin tim Visualisasi Data beranggotakan 2 orang dengan menggunakan Tableau di dalam divisi Manajemen Sumber Daya Manusia (Human Capital Management/HCM), serta menyajikan analisis dan presentasi data SDM perusahaan.",
        en: "Led a 2-person Data Visualization team using Tableau within the Human Capital Management (HCM) division, delivering analysis and presentation of corporate HR data."
      },
      highlights: {
        id: [
          "Merancang dasbor Tableau interaktif yang memangkas waktu pelaporan bulanan divisi HCM sebesar 30% serta mempercepat pengambilan keputusan terkait karyawan bagi para VP dan AVP.",
          "Menganalisis kumpulan data SDM berskala besar untuk mengidentifikasi tren kinerja dan memberikan wawasan terukur bagi optimalisasi sumber daya manusia.",
          "Menyampaikan temuan kepada jajaran pimpinan senior (VP dan AVP) guna mendukung pengambilan keputusan strategis terkait tenaga kerja."
        ],
        en: [
          "Designed interactive Tableau dashboards that cut the HCM division's monthly reporting time by 30% and sped up employee-related decisions for VPs and AVPs.",
          "Analyzed large-scale HR datasets to identify performance trends and deliver measurable insights for human resource optimization.",
          "Presented findings to senior leadership (VPs and AVPs) to support strategic workforce decision-making."
        ]
      },
      tags: ["Tableau", "Data Visualization", "Data Analysis", "Dashboarding", "HR Analytics"]
    },
    {
      id: "exp-2",
      type: "work",
      period: { id: "September 2025 – Januari 2026", en: "September 2025 – January 2026" },
      role: { id: "Front End Developer", en: "Front End Developer" },
      company: "SmaRT-RW Community Admin System ",
      location: { id: "Bogor (Remote)", en: "Bogor (Remote)" },
      summary: {
        id: "Mengembangkan antarmuka aplikasi web administrasi RT-RW yang responsif dan mudah diakses, mendukung digitalisasi layanan bagi lebih dari 70% warga.",
        en: "Developing a responsive and accessible web-based administrative interface for neighborhood (RT-RW) units, supporting the digitalization of services for over 70% of residents."
      },
      highlights: {
        id: [
          "Merancang UI responsif dan inklusif yang mampu digunakan warga dari berbagai usia, mendorong adopsi layanan digital hingga lebih dari 70% warga",
          "Membangun dan mengintegrasikan komponen front-end dengan back-end melalui API, menghadirkan alur data yang terhubung dan real-time",
          "Menggantikan pencatatan manual dengan sistem web terpusat, meningkatkan efisiensi pengelolaan data hingga 85%."
        ],
        en: [
          "Designing a responsive and inclusive UI accessible to citizens of all ages, driving the adoption of digital services among more than 70% of the population.",
          "Building and integrating front-end components with the back-end via APIs, enabling a connected, real-time data flow.",
          "Replaces manual recording with a centralized web system, increasing data management efficiency by up to 85%"
        ]
      },
      tags: ["HTML5", "CSS3", "Bootstrap", "Vanilla JS", "Laravel", "API", "UI/UX", "Figma"]
    },
    {
      id: "exp-3",
      type: "education",
      period: { id: "2022 – 2026", en: "2022 – 2026" },
      role: { id: "S1 Teknik Informatika", en: "B.Sc. in Informatics Engineering" },
      company: "Telkom University",
      location: { id: "Indonesia", en: "Indonesia" },
      summary: {
        id: "Lulus dengan predikat sangat memuaskan (IPK 3.68/4.00)",
        en: "Graduated with honors (GPA 3.68/4.00)."
      },
      highlights: {
        id: [
          "Anggota Sentral Kerohanian Islam (SKI) (2022–2023).",
          "Skripsi: Peramalan Penjualan Untuk Estimasi Kebutuhan Stok Barang Di Toko Bp Mart Menggunakan Algoritma XGBoost"
        ],
        en: [
          "Member of the Islamic Spirituality Center (SKI) organization (2022–2023).",
          "Undergraduate Thesis: Sales Forecasting for Stock Requirement Estimation at Bp Mart Store Using the XGBoost Algorithm"
        ]
      },
      tags: ["Machine Learning", "Algorithms", "Artificial Intelligence", "Web Engineering", "Database System"]
    },
  ],

  certificates: [
    {
      title: "Belajar Penerapan Data Science dengan Microsoft Fabric",
      issuer: "Dicoding Indonesia",
      date: "2026-08-26",
      preview: true,
      url: "assets/certificates/data-science-microsoft-fabric.pdf"
    },
    {
      title: "Data - AI Agent for Data Analysis",
      category: "certification",
      issuer: "Hacktiv8 Indonesia & IBM SkillsBuild",
      date: "2026-08-10",
      preview: true,
      url: "assets/certificates/ibm-ai-agent-data-analysis.pdf",
      transcript: "assets/certificates/ibm-ai-agent-transcript.pdf"
    },
    {
      title: "Belajar Pemrograman Prosedural dengan Python",
      issuer: "Dicoding Indonesia",
      date: "2025-11-23",
      preview: true,
      url: "assets/certificates/python-prosedural.pdf"
    },
    {
      title: "Belajar Dasar Data Science",
      issuer: "Dicoding Indonesia",
      date: "2025-11-22",
      preview: true,
      url: "assets/certificates/dasar-data-science.pdf"
    },
    {
      title: "Belajar Dasar Visualisasi Data",
      issuer: "Dicoding Indonesia",
      date: "2025-11-22",
      preview: true,
      url: "assets/certificates/dasar-visualisasi-data.pdf"
    },
    {
      title: "Belajar Dasar Structured Query Language (SQL)",
      issuer: "Dicoding Indonesia",
      date: "2025-11-22",
      preview: true,
      url: "assets/certificates/dasar-sql.pdf"
    },
    {
      title: "Belajar Penggunaan Generative AI",
      issuer: "Dicoding Indonesia",
      date: "2025-11-22",
      preview: true,
      url: "assets/certificates/generative-ai.pdf"
    }
  ],

  projects: [
    {
      id: "telkomsat", category: "analytics", year: "2025", accent: "cyan",
      metric: "−30%", caption: { id: "Waktu pelaporan bulanan", en: "Monthly reporting time" },
      title: { id: "Dashboard SDM Telkomsat", en: "Telkomsat HR Dashboard" },
      shortDesc: {
        id: "Dashboard Tableau untuk memantau tren kinerja karyawan dan mempercepat laporan bulanan tim SDM.",
        en: "An interactive Tableau dashboard for tracking employee performance trends and speeding up monthly HR reports."
      },
      fullDesc: {
        id: "Di PT Telkom Satelit Indonesia, saya memimpin tim visualisasi data beranggotakan dua orang. Kami mengolah data karyawan menjadi dashboard interaktif untuk divisi Human Capital Management.",
        en: "At PT Telkom Satelit Indonesia, I led a two-person visualization team. We turned employee data into an interactive dashboard for Human Capital Management."
      },
      highlights: {
        id: ["Menganalisis tren kinerja karyawan.", "Memangkas waktu penyusunan laporan bulanan hingga 30%.", "Mempresentasikan hasil analisis kepada VP dan AVP."],
        en: ["Analyzed employee performance trends.", "Reduced monthly reporting time by 30%.", "Presented findings to VPs and AVPs."]
      },
      tags: ["Tableau", "HR Analytics", "Data Visualization"]
    },
    {
      id: "bp-mart", category: "ml", year: "2026", accent: "violet",
      metric: "XGBoost", caption: { id: "Prediksi penjualan", en: "Sales forecasting" },
      title: { id: "Prediksi Penjualan BP Mart", en: "BP Mart Sales Forecast" },
      shortDesc: {
        id: "Penelitian skripsi tentang penggunaan prediksi penjualan untuk memperkirakan kebutuhan stok barang di BP Mart.",
        en: "A thesis on estimating inventory needs at BP Mart through sales forecasting."
      },
      fullDesc: {
        id: "Berapa banyak barang yang perlu disiapkan toko? Dalam skripsi di Telkom University, saya menggunakan XGBoost untuk meramalkan penjualan sebagai dasar estimasi kebutuhan stok BP Mart.",
        en: "How much stock should the store prepare? For my thesis at Telkom University, I used XGBoost to forecast sales and estimate inventory needs at BP Mart."
      },
      highlights: {
        id: ["Meramalkan penjualan dengan algoritma XGBoost.", "Menggunakan hasil ramalan untuk memperkirakan kebutuhan stok."],
        en: ["Forecast sales with XGBoost.", "Used the forecasts to estimate stock requirements."]
      },
      tags: ["XGBoost", "Machine Learning", "Forecasting"]
    },
    {
      id: "smart-rw", category: "webapp", year: "2025–26", accent: "emerald",
      metric: ">70%", caption: { id: "Warga pengguna layanan", en: "Resident adoption" },
      title: { id: "Administrasi SmaRT-RW", en: "SmaRT-RW Administration" },
      shortDesc: {
        id: "Aplikasi web untuk membantu warga mengakses layanan RT dan RW serta menggantikan pencatatan manual.",
        en: "A web app that helps residents access neighborhood services and replaces manual record keeping."
      },
      fullDesc: {
        id: "Sebagai pengembang frontend, saya merancang antarmuka responsif untuk warga dari berbagai kelompok usia dan menghubungkannya ke layanan administrasi melalui API.",
        en: "As a frontend developer, I designed a responsive interface for residents of different ages and connected it to administrative services via an API."
      },
      highlights: {
        id: ["Mengintegrasikan antarmuka dengan API Laravel.", "Mendukung adopsi layanan digital oleh lebih dari 70% warga."],
        en: ["Integrated the interface with a Laravel API.", "Helped more than 70% of residents adopt digital services."]
      },
      tags: ["JavaScript", "Bootstrap", "Laravel", "Figma", "API"]
    }
  ]
};
