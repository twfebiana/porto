'use client';
import React, { useState } from 'react';
import { Mail, Phone, ExternalLink, ChevronRight, BarChart3, Database, Code, Layout, Server, LineChart, Award, X } from 'lucide-react';

// Komponen LinkedIn SVG Kustom (Sudah diperbaiki)
const Linkedin = ({ className = "", size = 20 }: { className?: string; size?: number }) => (
  <svg
    className={`w-5 h-5 ${className}`}
    width={size}
    height={size}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

export default function App() {
  // Styles for smooth scrolling
  React.useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-200">
      <Navbar />
      <main>
        <HeroSection />
        <ToolsSection />
        <AboutSection />
        <ExperienceSection />
        <CertificationsSection />
        <ProjectsSection />
      </main>
      <Footer />
    </div>
  );
}

const Navbar = () => {
  const navLinks = [
    { name: 'Beranda', href: '#home' },
    { name: 'Profil', href: '#about' },
    { name: 'Keahlian', href: '#tools' },
    { name: 'Pengalaman', href: '#experience' },
    { name: 'Sertifikasi', href: '#certifications' },
    { name: 'Proyek', href: '#projects' },
    { name: 'Kontak', href: '#contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
        <div className="font-serif font-bold text-xl text-blue-900 tracking-tight">
          Portofolio.
        </div>
        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
        {/* Mobile menu could be added here, keeping simple for now */}
        <div className="md:hidden text-slate-600 font-medium">Menu</div>
      </div>
    </nav>
  );
};

const HeroSection = () => {
  return (
    <section id="home" className="pt-8 pb-12 md:pt-12 md:pb-16 px-6 max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-8 md:gap-12">
      <div className="flex-1 text-center md:text-left space-y-5">
        <h2 className="text-blue-700 font-semibold tracking-wider text-sm uppercase">Informatics Engineering Fresh Graduate</h2>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-blue-950 leading-tight">
          Hi, I'm <br className="hidden md:block" /> Tri Wahyu Febiana.
        </h1>
        {/* <p className="text-lg text-slate-600 max-w-xl mx-auto md:mx-0 leading-relaxed">
          Saya adalah seorang lulusan Teknik Informatika yang bersemangat untuk memulai karir sebagai <strong>Data Analyst</strong>. Saya membantu mengubah data yang rumit menjadi wawasan yang dapat ditindaklanjuti untuk mendukung keputusan bisnis yang lebih baik.
        </p> */}
        <p className="text-lg text-slate-600 max-w-xl mx-auto md:mx-0 leading-relaxed">
          Lulusan S1 Teknik Informatika yang memiliki minat dan fokus pada bidang
          <strong> Data Management, Data Analytics, dan Digital Transformation</strong>.
          Memiliki pengalaman dalam pengolahan dan analisis data, pengembangan sistem informasi, serta pembuatan dashboard interaktif menggunakan Microsoft Excel, SQL, Power BI, dan Looker Studio untuk mendukung pengelolaan informasi dan kebutuhan bisnis.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <a href="#projects" className="bg-blue-900 text-white px-8 py-3 rounded-full font-medium hover:bg-blue-800 transition-all shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2">
            Lihat Portofolio Saya <ChevronRight size={18} />
          </a>
          <a href="#contact" className="bg-blue-50 text-blue-900 border border-blue-200 px-8 py-3 rounded-full font-medium hover:bg-blue-100 transition-all flex items-center justify-center">
            Hubungi Saya
          </a>
        </div>
      </div>
      
      {/* Profile Image */}
      <div className="flex-1 flex justify-center md:justify-end">
        <div className="relative w-64 h-64 md:w-80 md:h-80">
          <div className="absolute inset-0 bg-slate-300 rounded-full blur-2xl opacity-60 animate-pulse"></div>
          <div className="relative h-full w-full bg-slate-200 rounded-full border-4 border-white shadow-xl overflow-hidden flex items-center justify-center">
             <img 
               src="/Foto_grey.jpg" 
               alt="Foto Profil" 
               className="w-full h-full object-cover" 
             />
          </div>
        </div>
      </div>
    </section>
  );
};

const ToolsSection = () => {
  const tools = [
    { name: 'Excel', icon: <Database size={20}/> },
    { name: 'PowerBI', icon: <BarChart3 size={20}/> },
    { name: 'Looker', icon: <LineChart size={20}/> },
    { name: 'SQL', icon: <Server size={20}/> },
    { name: 'Python', icon: <Code size={20}/> },
    { name: 'VSCode', icon: <Code size={20}/> },
    { name: 'HTML/CSS', icon: <Layout size={20}/> },
    { name: 'JavaScript', icon: <Code size={20}/> },
  ];

  return (
    <section id="tools" className="py-12 bg-white border-y border-slate-100">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-widest mb-8">Tools & Teknologi yang saya gunakan</p>
        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
          {tools.map((tool) => (
            <div key={tool.name} className="flex items-center gap-2 text-slate-600 bg-slate-50 px-4 py-2 rounded-lg border border-slate-200 hover:border-blue-300 hover:text-blue-700 transition-colors cursor-default shadow-sm">
              <span className="text-blue-500">{tool.icon}</span>
              <span className="font-medium text-sm">{tool.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      {/* Garis Pemisah Estetik */}
      <div className="flex items-center justify-center w-full mb-12 opacity-70">
        <div className="h-px bg-gradient-to-r from-transparent to-slate-300 w-24 md:w-40"></div>
        <div className="mx-4 w-2 h-2 rotate-45 bg-blue-900"></div>
        <div className="h-px bg-gradient-to-l from-transparent to-slate-300 w-24 md:w-40"></div>
      </div>
      
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-blue-950 mb-12 text-center">Profil Singkat</h2>
      {/* 
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-5 space-y-6">
          <h3 className="text-2xl md:text-3xl font-serif text-slate-800 leading-snug">
            "Mengubah kompleksitas data menjadi wawasan yang bermakna."
          </h3>
          <div className="flex flex-wrap gap-2 pt-4">
            <span className="px-4 py-1.5 bg-blue-50 text-blue-800 text-xs font-bold tracking-wider rounded-full border border-blue-200">SARJANA KOMPUTER</span>
            <span className="px-4 py-1.5 bg-slate-50 text-slate-700 text-xs font-bold tracking-wider rounded-full border border-slate-200">TEKNIK INFORMATIKA</span>
          </div>
        </div>
        
        <div className="md:col-span-7 bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-slate-100 relative">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-800 rounded-l-2xl"></div>

          <div className="space-y-5 text-slate-600 leading-relaxed text-left">
            <p>
              Lulusan Teknik Informatika dari Universitas
              Trunodjoyo Madura dengan IPK 3,77/4,00. Memiliki ketertarikan pada bidang
              <strong> Data Analytics, Business Intelligence, dan Data
              Management</strong>. Saya memiliki pengalaman dalam mengumpulkan,
              mengolah, membersihkan, memvalidasi, dan menganalisis data melalui
              kegiatan penelitian maupun proyek analisis data. Salah satu
              pengalaman tersebut adalah membangun model
              <i> Aspect-Based Sentiment Analysis</i> menggunakan IndoBERT
              sebagai bagian dari penelitian analisis ulasan layanan rumah sakit.
            </p>

            <p>
              Selain itu, saya memiliki pengalaman mengembangkan dashboard
              interaktif untuk memantau KPI, menganalisis tren penjualan,
              mengevaluasi performa bisnis, serta menyajikan informasi melalui
              visualisasi data menggunakan Microsoft Excel, SQL, Power BI,
              dan Looker Studio. Saya juga memiliki pengalaman dalam mengelola database dan
              melakukan pengolahan informasi secara terstruktur untuk
              menghasilkan data yang konsisten dan mudah dianalisis.
            </p>

            <p>
              Pengalaman sebagai IT Support di Badan Pendapatan Daerah
              Kabupaten Mojokerto serta Bendahara Laboratorium Teknik
              Informatika turut membekali saya dengan kemampuan administrasi,
              verifikasi data, dan perhatian terhadap detail. Di samping kemampuan teknis,
              pengalaman sebagai Asisten Praktikum dan Asisten Peneliti
              membentuk kemampuan komunikasi, koordinasi lintas fungsi,
              pemecahan masalah, serta kerja sama tim.
            </p>
          </div>
        </div>
      </div>
      */}

      {/* <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center"> */}
        {/* <div className="md:col-span-5 space-y-6">
          <h3 className="text-2xl md:text-3xl font-serif text-slate-800 leading-snug">
            "Mengubah kompleksitas data menjadi wawasan yang bermakna."
          </h3>
          <div className="flex flex-wrap gap-2 pt-4">
            <span className="px-4 py-1.5 bg-blue-50 text-blue-800 text-xs font-bold tracking-wider rounded-full border border-blue-200">SARJANA KOMPUTER</span>
            <span className="px-4 py-1.5 bg-slate-50 text-slate-700 text-xs font-bold tracking-wider rounded-full border border-slate-200">TEKNIK INFORMATIKA</span>
          </div>
        </div> */}
        
        <div className="md:col-span-7 bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-slate-100 relative">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-800 rounded-l-2xl"></div>
          <div className="space-y-5 text-slate-600 leading-relaxed text-left">
            <p>
              Saya merupakan lulusan S1 Teknik Informatika Universitas Trunojoyo Madura dengan IPK 3,77/4,00. Memiliki ketertarikan pada bidang
              <strong> Data Management, Data Analytics, dan Digital Transformation</strong>. Saya memiliki pengalaman dalam mengumpulkan,
              mengolah, membersihkan, memvalidasi, dan menganalisis data melalui
              kegiatan penelitian maupun proyek analisis data.
            </p>

            <p>
              Selain itu, saya memiliki pengalaman merancang dan mengembangkan sistem informasi berbasis web, termasuk membangun Content Management System (CMS), mengelola basis data, dan mengembangkan dashboard admin untuk mendukung pengelolaan informasi perusahaan. Saya juga memiliki pengalaman membuat dashboard interaktif menggunakan Microsoft Excel, SQL, Power BI, dan Looker Studio untuk menyajikan informasi, menganalisis tren, serta memantau indikator kinerja.
            </p>

            <p>
              Pengalaman sebagai IT Support di Badan Pendapatan Daerah Kabupaten Mojokerto memberikan pemahaman mengenai dukungan operasional IT dan pemrosesan dokumen perpajakan dalam skala besar. Sementara itu, pengalaman sebagai Asisten Praktikum dan Asisten Peneliti membekali saya dengan kemampuan komunikasi, penyusunan materi, koordinasi, pemecahan masalah, serta kerja sama tim.
            </p>
          </div>
        </div>
      {/* </div> */}
      
    </section>
  );
};

const ExperienceSection = () => {
  const experiences = [
    {
      id: 1,
      type: 'Pengalaman Kerja',
      role: 'Asisten Peneliti',
      company: 'Universitas Trunodjoyo Madura',
      period: 'Agu 2025 - Des 2025',
      description: [
        'Melaksanakan penelitian pada program MBKM Riset dengan topik "Multilabel Aspect Based Sentiment Analysis (M-ABSA) of Healthcare Service Based on Opinion Extraction and Powerset Labelling".',
        'Mengelola proses pengumpulan data, pembersihan data, dan melakukan pelabelan ulasan pelayanan rumah sakit secara terstruktur untuk membangun dataset penelitian.',
        'Berhasil mengembangkan dan melatih model klasifikasi sentimen menggunakan arsitektur IndoBERT serta mengevaluasi performanya menggunakan metrik evaluasi model.',
        'Menyusun dokumentasi teknis dan laporan penelitian berdasarkan tahapan serta hasil penelitian.'
      ],
      image: '/riset2.jpeg' 
    },
    {
      id: 2,
      type: 'Pengalaman Kerja',
      role: 'Asisten Praktikum',
      company: 'Universitas Trunodjoyo Madura',
      period: 'Agu 2023 - Des 2025',
      description: [
        'Memberikan bimbingan dalam kegiatan praktikum untuk mata kuliah Pengantar Teknologi Informasi, Dasar Pemrograman Web, dan Jaringan Komputer.',
        'Mengelola 2 kelas praktikum per semester dengan total 60+ mahasiswa.',
        'Menyusun materi dan modul praktikum, serta melakukan evaluasi dan penilaian tugas praktikum.',
        'Memberikan pendampingan proaktif dan troubleshooting live-code kepada mahasiswa yang mengalami kendala teknis selama sesi kelas berlangsung.',
        'Menjadi mentor untuk penugasan dan proyek bagi lebih dari 20 mahasiswa per semester serta memastikan target pembelajaran praktikum tercapai secara tepat waktu.'
      ],
      image: '/Asprak1.jpeg' 
    },
    {
      id: 3,
      type: 'Pengalaman Kerja',
      role: 'IT Staff',
      company: 'PT Media Nusa Mandiri',
      period: 'Feb 2025 - Jun 2025',
      description: [
        'Berhasil merancang dan mengembangkan website profil perusahaan secara full-stack, mulai dari desain UI/UX di Figma hingga implementasi menggunakan pola arsitektur MVC dengan menerapkan framework Tailwind CSS, dan jQuery.',
        'Berhasil membangun sistem Content Management System (CMS) untuk mengelola harga produk, diskon, event, informasi perusahaan, artikel blog, dan layanan jasa secara dinamis.',
        'Melakukan pendataan keluhan serta masukan klien terkait produk sistem informasi akuntansi yang dikembangkan oleh perusahaan.',
        'Berkoordinasi secara lintas fungsi dengan tim IT, Quality Control, dan manajemen untuk mengintegrasikan perbaikan dan memastikan pengembangan web selaras dengan tujuan bisnis perusahaan.'
      ],
      image: '/medusa1.jpeg'
    },
    {
      id: 4,
      type: 'Pengalaman Kerja',
      role: 'IT Support',
      company: 'Badan Pendapatan Daerah Kabupaten Mojokerto',
      period: 'Jan 2025 - Feb 2025',
      description: [
        'Menangani instalasi, perakitan, dan pemeliharaan perangkat keras IT (komputer, monitor, printer, dan infrastruktur kabel) untuk menjamin kelancaran operasional kerja.',
        'Berkontribusi dalam pemrosesan 600.000+ Surat Pemberitahuan Pajak Terutang (SPPT) PBB P-2 dalam kurun waktu kurang dari 1 bulan dengan tingkat akurasi tinggi.',
        'Membantu pelayanan administrasi perpajakan di Mall Pelayanan Publik untuk mendukung kelancaran pelayanan pajak kepada masyarakat.'
      ],
      image: '/Bapenda1.jpeg'
    },
    {
      id: 5,
      type: 'Pengalaman Organisasi',
      role: 'Bendahara Laboratorium Teknik Informatika',
      company: 'Wargalab Universitas Trunodjoyo Madura',
      period: 'Jun 2024 - Jun 2025',
      description: [
        'Mengelola administrasi dan alokasi anggaran keuangan untuk pengadaan inventaris barang laboratorium pada 5 ruangan Laboratorium Program Studi Teknik Informatika guna mendukung kegiatan praktikum dan operasional laboratorium.',
        'Mengatur dan memproses pencairan honorarium untuk 36 Asisten Praktikum serta 15 Admin Mahasiswa di seluruh ruangan laboratorium.'
      ],
      image: '/wargalab1.jpeg' 
    }
  ];

  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-center w-full mb-12 opacity-70">
          <div className="h-px bg-gradient-to-r from-transparent to-slate-300 w-24 md:w-40"></div>
          <div className="mx-4 w-2 h-2 rotate-45 bg-blue-900"></div>
          <div className="h-px bg-gradient-to-l from-transparent to-slate-300 w-24 md:w-40"></div>
        </div>

        <h2 className="font-serif text-3xl md:text-4xl font-bold text-blue-950 mb-16 text-center">Pengalaman & Organisasi</h2>
        
        <div className="space-y-16 md:space-y-24">
          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={exp.id} className={`flex flex-col gap-8 md:gap-16 items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                
                {/* Content Details */}
                <div className="flex-1 space-y-4">
                  <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-full border border-blue-100">
                    {exp.type}
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-slate-900">{exp.role}</h3>
                  <div className="text-blue-600 font-medium">
                    {exp.company} <span className="text-slate-400 mx-2">•</span> <span className="text-slate-500">{exp.period}</span>
                  </div>
                  
                  {/* List Bullet Point Deskripsi */}
                  <ul className="space-y-2 text-slate-600 leading-relaxed text-sm md:text-base list-disc pl-5">
                    {exp.description.map((item, itemIdx) => (
                      <li key={itemIdx}>{item}</li>
                    ))}
                  </ul>
                </div>
                
                {/* Visual Image */}
                <div className="flex-1 w-full max-w-md">
                  <div className="aspect-[4/3] bg-slate-100 rounded-xl overflow-hidden relative shadow-md group">
                     <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/20 to-blue-300/10 mix-blend-multiply transition-opacity group-hover:opacity-0 z-10 pointer-events-none"></div>
                     <img 
                       src={exp.image} 
                       alt={`Ilustrasi ${exp.role}`} 
                       className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                       onError={(e) => {
                         e.currentTarget.src = 'https://via.placeholder.com/600x450?text=Gambar+Belum+Tersedia';
                       }}
                     />
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// --- BAGIAN PELATIHAN & SERTIFIKASI ---
const CertificationsSection = () => {
  // State untuk menyimpan data sertifikat yang sedang dibuka di jendela mengambang
  const [selectedCert, setSelectedCert] = useState<typeof certifications[0] | null>(null);

  const certifications = [
    {
        id: 1,
        title: 'Junior Web Programmer',
        issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
        date: 'Jun 2024 - Jun 2027',
        description: 'Mempelajari struktur data, implementasi antarmuka pengguna (UI), pemrograman terstruktur, penggunaan library, penulisan kode sesuai guidelines, instalasi tools, dokumentasi program, dan debugging.',
        image: '/Sertifikat BNSP_page-0001.jpg' 
    },
    {
      id: 2,
      title: 'Google Looker Studio',
      issuer: 'MySkill',
      date: 'Okt 2026',
      description: 'Mempelajari dasar Looker Studio, persiapan layout, pengolahan visualisasi data, penggunaan filter dan kontrol, pembuatan calculated field, serta penyusunan proyek portofolio.',
      image: '/Sertifikat MySkill - Google Looker Data Studio.jpg' 
    },
    {
      id: 3,
      title: 'SQL for Data Analyst',
      issuer: 'MySkill',
      date: 'Okt 2026',
      description: 'Mempelajari dasar database, persiapan dan manipulasi tabel, ALTER TABLE, basic SQL, GROUP BY, fungsi agregasi, SQL JOIN, pengolahan string dan tanggal, subquery, CTE, serta penggunaan SQL keywords untuk analisis data.',
      image: '/Sertifikat MySkill - SQL for Data Analyst.jpg' 
    },
    {
      id: 4,
      title: 'Business Metrics',
      issuer: 'MySkill',
      date: 'Oct 2026',
      description: 'Mempelajari konsep dan tujuan metrik bisnis, contoh metrik dalam bisnis, Key Performance Indicator (KPI), serta Objectives and Key Results (OKR) dan penerapannya dalam analisis data untuk mendukung pengambilan keputusan.',
      image: '/Sertifikat MySkill -  Business Metrics.jpg' 
    },
    {
      id: 5,
      title: 'Intro to Data Analyst',
      issuer: 'RevoU',
      date: 'Sep 2026',
      description: 'Mengikuti kelas interaktif pengenalan data analyst, praktik penggunaan tools dan SQL, memahami penerapan analisis data di dunia kerja, serta mempelajari persiapan karier dan kebutuhan industri.',
      image: '/Sertifikat RevoU - Data Analyst.jpg' 
    },
    {
      id: 6,
      title: 'Introduction to PowerBI',
      issuer: 'Simplilearn',
      date: 'Sep 2026',
      description: 'Mempelajari pengenalan Power BI, fitur-fitur utama, pengolahan dan visualisasi data, serta praktik pembuatan laporan dan dashboard interaktif.',
      image: '/Sertifikat Simplilearn - Introduction to PowerBI.jpg' 
    },
    {
      id: 7,
      title: 'Introduction to MS Excel',
      issuer: 'Simplilearn',
      date: 'Sep 2026',
      description: 'Mempelajari pengenalan Microsoft Excel, fitur-fitur utama, pengolahan dan visualisasi data, serta praktik pembuatan laporan dan dashboard interaktif.',
      image: '/Sertifikat Simplilearn - Introduction to MS Excel.jpg' 
    },
    {
      id: 8,
      title: 'Basic Data',
      issuer: 'MySkill',
      date: 'Sep 2026',
      description: 'Mempelajari dasar-dasar data, proses bisnis, data storytelling, dashboard, pengambilan keputusan berbasis data, nilai bisnis dari data, proyek data, serta pengenalan berbagai peran dan karier di bidang data.',
      image: '/Sertifikat MySkill - Basic Data.jpg' 
    },
    {
      id: 9,
      title: 'Data Science Fundamentals',
      issuer: 'DQLab',
      date: 'Jun 2024',
      description: 'Mempelajari dasar Data Science menggunakan Python, R, dan SQL, meliputi pengambilan, pengolahan, dan analisis data serta pengelolaan database.',
      image: '/Sertifikat DQLab Data Science Fundamental.jpg' 
    },
    
    // --- KURANG RELEVAN
    {
      id: 10,
      title: 'CCNAv7: Switching, Routing, and Wireless Essentials',
      issuer: 'Cisco Networking Academy',
      date: 'Jul 2024',
      description: 'Mempelajari konfigurasi dan pengelolaan jaringan Cisco, meliputi switching, VLAN, routing, IPv4/IPv6, wireless, keamanan jaringan, serta troubleshooting.',
      image: '/Sertifikat Cisco Switching Routing Wireless.jpg' 
    },
    {
      id: 11,
      title: 'Networking Essentials',
      issuer: 'Cisco Networking Academy',
      date: 'Jan 2024',
      description: 'Mempelajari dasar jaringan komputer, perangkat jaringan, Ethernet, pengalamatan IP, konfigurasi Cisco, serta praktik pembangunan dan troubleshooting jaringan skala kecil.',
      image: '/Sertifikat Cisco - Networking Essentials.jpg' 
    },
    {
      id: 12,
      title: 'Asisten Praktikum Teknik Informatika',
      issuer: 'Fakultas Teknik Universitas Trunodjoyo Madura',
      date: 'Agu 2023 - Des 2025',
      description: 'Mendukung pelaksanaan praktikum Teknik Informatika pada mata kuliah Dasar Pengembangan Web, Jaringan Komputer, dan Pengantar Teknologi Informasi, termasuk membantu mahasiswa memahami materi dan menyelesaikan tugas praktikum.',
      image: '/Sertifikat Wargalab 2023.jpg' 
    }
  ];

  return (
    <section id="certifications" className="py-24 bg-slate-50 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Garis Pemisah Estetik */}
        <div className="flex items-center justify-center w-full mb-12 opacity-70">
          <div className="h-px bg-gradient-to-r from-transparent to-slate-300 w-24 md:w-40"></div>
          <div className="mx-4 w-2 h-2 rotate-45 bg-blue-900"></div>
          <div className="h-px bg-gradient-to-l from-transparent to-slate-300 w-24 md:w-40"></div>
        </div>

        <h2 className="font-serif text-3xl md:text-4xl font-bold text-blue-950 mb-4 text-center">Riwayat Pelatihan & Sertifikasi</h2>
        <p className="text-center text-slate-600 mb-16 max-w-2xl mx-auto">
          Berbagai program sertifikasi dan pelatihan berkelanjutan yang saya ikuti untuk terus meningkatkan kompetensi dan wawasan teknologi.
        </p>

        {/* Grid Card Sertifikat */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {certifications.map((cert) => (
            <div key={cert.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg hover:border-blue-200 transition-all duration-300 group flex flex-col">
              
              {/* Bagian Gambar Sertifikat */}
              <div 
                className="h-48 w-full bg-slate-100 relative overflow-hidden shrink-0 border-b border-slate-100 cursor-pointer"
                onClick={() => setSelectedCert(cert)}
              >
                {/* Efek Hover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/20 to-blue-300/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none"></div>
                
                {/* Tag Gambar */}
                <img 
                  src={cert.image} 
                  alt={`Sertifikat ${cert.title}`} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Gambar+Sertifikat';
                  }}
                />
              </div>

              {/* Bagian Teks Detail */}
              <div className="p-6 md:p-8 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-50 text-blue-600 p-2 rounded-lg shrink-0">
                    <Award size={18} />
                  </div>
                  <p className="text-sm font-semibold text-blue-700">{cert.issuer}</p>
                </div>
                
                <h3 
                  className="font-serif font-bold text-lg text-slate-900 leading-snug mb-3 cursor-pointer hover:text-blue-800 transition-colors"
                  onClick={() => setSelectedCert(cert)}
                >
                  {cert.title}
                </h3>
                
                <div className="mb-4">
                  <span className="text-xs font-medium text-slate-500 bg-slate-50 inline-block px-2.5 py-1 rounded-md border border-slate-100">
                    {cert.date}
                  </span>
                </div>
                
                {/* Deskripsi
                */}
                <p 
                  className="text-sm text-slate-600 leading-relaxed line-clamp-3 cursor-pointer hover:text-slate-900 transition-colors flex-1"
                  onClick={() => setSelectedCert(cert)}
                  title="Klik untuk membaca selengkapnya"
                >
                  {cert.description}
                </p>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* --- MODAL --- */}
      {selectedCert && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div 
            className="bg-white rounded-2xl w-full md:w-1/3 min-w-[320px] max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 relative overflow-hidden animate-in fade-in zoom-in duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Tombol Tutup (X) */}
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-3 right-3 z-20 bg-white/80 hover:bg-white text-slate-700 p-2 rounded-full shadow-md transition-colors"
              aria-label="Tutup"
            >
              <X size={18} />
            </button>

            {/* Gambar dalam Modal (Ukuran Terkunci) */}
            <div className="h-44 w-full bg-slate-100 relative overflow-hidden border-b border-slate-100 shrink-0">
              <img 
                src={selectedCert.image} 
                alt={selectedCert.title} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Gambar+Sertifikat';
                }}
              />
            </div>

            {/* Isi Konten Lengkap (Bisa Di-scroll Jika Teks Sangat Panjang) */}
            <div className="p-6 overflow-y-auto flex-1 space-y-4">
              <div className="flex items-center gap-3">
                <div className="bg-blue-50 text-blue-600 p-2 rounded-lg shrink-0">
                  <Award size={18} />
                </div>
                <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                  {selectedCert.issuer}
                </p>
              </div>
              
              <h3 className="font-serif text-xl font-bold text-slate-900 leading-snug">
                {selectedCert.title}
              </h3>
              
              <div>
                <span className="text-xs font-medium text-slate-500 bg-slate-50 inline-block px-2.5 py-1 rounded-md border border-slate-100">
                  {selectedCert.date}
                </span>
              </div>
              
              <p className="text-slate-600 text-sm leading-relaxed">
                {selectedCert.description}
              </p>
            </div>

            {/* Tombol Tutup di Bagian Bawah Modal */}
            <div className="p-4 border-t border-slate-100 flex justify-end shrink-0 bg-white">
              <button
                onClick={() => setSelectedCert(null)}
                className="inline-flex items-center gap-2 text-sm font-medium text-white bg-blue-900 hover:bg-blue-800 px-5 py-2 rounded-full shadow-md transition-all"
              >
                Tutup
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};

const ProjectsSection = () => {
  // State untuk menyimpan data proyek yang sedang dibuka di jendela mengambang
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const projects = [
    {
      title: 'Excel Sales Analytics',
      category: 'Business Intelligence',
      description: 'Analisis data penjualan berbasis Microsoft Excel menggunakan Pivot Table dan Pivot Chart interaktif. Menyajikan ringkasan KPI (Sales, Profit, Quantity), tren penjualan bulanan, komposisi kategori, serta Top 10 produk terlaris yang dilengkapi Slicer dinamis untuk analisis data yang cepat dan presisi.',
      tools: ['Excel'],
      image: '/excel1.png',
      link: 'https://docs.google.com/spreadsheets/d/14EraCQkBe8OtzYlkqcAYGvD2tzdgumgJ/edit?usp=drive_link&ouid=109983969346197601829&rtpof=true&sd=true'
    },
    {
      title: 'Retail Transaction Performance Dashboard',
      category: 'Business Intelligence',
      description: 'Dashboard interaktif berbasis Looker Data Studio untuk menganalisis performa transaksi ritel, tren pendapatan harian, efektivitas metode pembayaran, dan kontribusi profit per kategori produk.',
      tools: ['Looker', 'Data Studio'],
      image: '/looker1.png',
      link: 'https://datastudio.google.com/reporting/762236b9-cf24-4df8-810a-ef3a2562e4f9' 
    },
    {
      title: 'Credit Card Performance Dashboard',
      category: 'Business Intelligence',
      description: 'Dashboard interaktif berbasis Looker Data Studio untuk memantau performa portofolio kartu kredit, analisis demografi nasabah, serta pemetaan profil risiko.',
      tools: ['Looker', 'Data Studio'],
      image: '/looker2.png',
      link: 'https://datastudio.google.com/reporting/00fce84e-4d43-4059-8b4a-6b4511c960fd'
    },
    {
      title: 'Supermarket Sales Dashboard',
      category: 'Business Intelligence',
      description: 'Dashboard interaktif berbasis PowerBi untuk memantau performa penjualan ritel supermarket, mencakup analisis profit, kontribusi pendapatan per kategori produk, distribusi metode pembayaran, serta evaluasi rata-rata rating kepuasan pelanggan.',
      tools: ['PowerBi'],
      image: '/powerbi1.png',
      link: 'https://drive.google.com/file/d/19oDJCrSY4IqX3JHNSp5G2ydvn7T4XyEt/view?usp=drive_link'
    },
    {
      title: 'Retail Sales Analytics',
      category: 'Data Analysis',
      description: 'Analisis komprehensif data penjualan ritel menggunakan Python dan Pandas untuk mengidentifikasi produk terlaris dan tren musiman.',
      tools: ['Excel', 'MySQL', 'Python'],
      image: '/da1.png', 
      link: 'https://twfebiana.github.io/data-porto/' 
    },
    {
      title: 'Salaries Analytics',
      category: 'Data Analysis',
      description: 'Analisis data Kaggle mengenai pola gaji pekerjaan Data Analyst berdasarkan jabatan, pengalaman, tipe pekerjaan, dan negara menggunakan SQL.',
      tools: ['PostgreSQL'],
      image: '/da2.png',
      link: 'https://twfebiana.github.io/sql-portofolio/'
    },
    {
      title: 'Fintechra Company Profile Website',
      category: 'Web Development',
      description: 'Website profil perusahaan fiktif yang menyediakan informasi layanan dan produk konsultasi akuntansi serta sistem informasi. Dilengkapi dengan database dan dashboard admin perusahaan untuk mengelola produk yang ditampilkan kepada pengguna serta mengelola pesan pengguna.',
      tools: ['Tailwind CSS', 'Jquery', 'Supabase (PostgreSQL)'],
      image: '/website1.png',
      link: 'https://fintechra-omega.vercel.app/#home'
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Garis Pemisah Estetik */}
        <div className="flex items-center justify-center w-full mb-12 opacity-70">
          <div className="h-px bg-gradient-to-r from-transparent to-slate-300 w-24 md:w-40"></div>
          <div className="mx-4 w-2 h-2 rotate-45 bg-blue-900"></div>
          <div className="h-px bg-gradient-to-l from-transparent to-slate-300 w-24 md:w-40"></div>
        </div>

        <h2 className="font-serif text-3xl md:text-4xl font-bold text-blue-950 mb-4 text-center">Proyek Pilihan</h2>
        <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
          Koleksi beberapa pekerjaan dan proyek akademik yang telah saya selesaikan, berfokus pada analitik data dan pengembangan web.
        </p>
        
        {/* Grid Kartu Proyek */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-md transition-shadow group flex flex-col">
              
              {/* Gambar Proyek */}
              <div 
                className="h-48 w-full bg-slate-100 relative overflow-hidden shrink-0 border-b border-slate-100 cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/20 to-blue-300/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/600x400?text=Gambar+Proyek';
                  }}
                />
              </div>
              
              {/* Detail Proyek */}
              <div className="p-6 flex flex-col flex-1">
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider block mb-2">{project.category}</span>
                
                <h3 
                  className="font-serif text-xl font-bold text-slate-900 mb-3 cursor-pointer hover:text-blue-800 transition-colors"
                  onClick={() => setSelectedProject(project)}
                >
                  {project.title}
                </h3>
                
                <p 
                  className="text-slate-600 text-sm mb-4 line-clamp-3 cursor-pointer hover:text-slate-900 transition-colors"
                  onClick={() => setSelectedProject(project)}
                  title="Klik untuk membaca selengkapnya"
                >
                  {project.description}
                </p>
                
                {/* Tagar / Tools Badge */}
                <div className="flex flex-wrap gap-1.5 mb-6 mt-auto pt-2">
                  {project.tools?.map((tool, toolIndex) => (
                    <span 
                      key={toolIndex} 
                      className="text-[11px] font-medium bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md border border-slate-200/80 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-colors"
                    >
                      #{tool}
                    </span>
                  ))}
                </div>

                {/* Tautan Proyek External */}
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-flex items-center text-sm font-medium text-blue-700 hover:text-blue-900 transition-colors"
                >
                  Lihat Detail <ExternalLink size={14} className="ml-1" />
                </a>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* --- MODAL POPUP --- */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="bg-white rounded-2xl w-full md:w-1/3 min-w-[320px] max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 relative overflow-hidden animate-in fade-in zoom-in duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Tombol Tutup (X) */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-3 right-3 z-20 bg-white/80 hover:bg-white text-slate-700 p-2 rounded-full shadow-md transition-colors"
              aria-label="Tutup"
            >
              <X size={18} />
            </button>

            {/* Gambar dalam Modal */}
            <div className="h-44 w-full bg-slate-100 relative overflow-hidden border-b border-slate-100 shrink-0">
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://via.placeholder.com/600x400?text=Gambar+Proyek';
                }}
              />
            </div>

            {/* Isi Konten Lengkap (Bisa Di-scroll) */}
            <div className="p-6 overflow-y-auto flex-1 space-y-4">
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider block">
                {selectedProject.category}
              </span>
              
              <h3 className="font-serif text-xl font-bold text-slate-900 leading-snug">
                {selectedProject.title}
              </h3>
              
              <p className="text-slate-600 text-sm leading-relaxed">
                {selectedProject.description}
              </p>

              {/* Tagar Tools */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {selectedProject.tools?.map((tool, toolIndex) => (
                  <span 
                    key={toolIndex} 
                    className="text-xs font-medium bg-blue-50 text-blue-800 px-2.5 py-1 rounded-md border border-blue-100"
                  >
                    #{tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Tombol Kunjungi Proyek (Tetap Terkunci di Bawah Modal) */}
            <div className="p-4 border-t border-slate-100 flex justify-end shrink-0 bg-white">
              <a 
                href={selectedProject.link} 
                target="_blank" 
                rel="noreferrer" 
                className="inline-flex items-center gap-2 text-sm font-medium text-white bg-blue-900 hover:bg-blue-800 px-5 py-2 rounded-full shadow-md transition-all"
              >
                Kunjungi Proyek <ExternalLink size={14} />
              </a>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};

const Footer = () => {
  // 1. Buat state untuk menyimpan tahun, beri nilai awal default
  const [currentYear, setCurrentYear] = React.useState(2026);

  React.useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer id="contact" className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-6">Mari Berdiskusi</h2>
        <p className="text-slate-400 mb-10 max-w-lg mx-auto">
          Saya selalu terbuka untuk mendiskusikan peluang baru di bidang pengelolaan data, analisis data, pengembangan sistem informasi, dan transformasi digital. 
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 mb-12">
          <a 
            href="https://mail.google.com/mail/?view=cm&fs=1&to=twfebiana@gmail.com" 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center gap-3 hover:text-white transition-colors bg-slate-800 px-6 py-3 rounded-full w-full sm:w-auto justify-center"
          >
            <Mail size={20} className="text-blue-400" />
            <span>Email</span>
          </a>
          <a href="https://wa.me/628990102287" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-white transition-colors bg-slate-800 px-6 py-3 rounded-full w-full sm:w-auto justify-center">
            <Phone size={20} className="text-green-400" />
            <span>WhatsApp</span>
          </a>
          <a 
            href="https://www.linkedin.com/in/in/tri-wahyu-febiana" 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center gap-3 hover:text-white transition-colors bg-slate-800 px-6 py-3 rounded-full w-full sm:w-auto justify-center"
          >
            <Linkedin size={20} className="text-blue-500 shrink-0" />
            <span>LinkedIn</span>
          </a>
        </div>
        
        <div className="pt-8 border-t border-slate-800 text-sm text-slate-500">
          {/* state currentYear */}
          <p>&copy; {currentYear} Portofolio.</p>
        </div>
      </div>
    </footer>
  );
};