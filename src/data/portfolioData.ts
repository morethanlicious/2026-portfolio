import {
  AccentTheme,
  CertificationItem,
  DraggableItemConfig,
  ExperienceItem,
  ProjectCategory,
  ProjectItem,
} from '../types/portfolio';

export const ACCENT_THEMES: AccentTheme[] = [
  {
    key: 'blue',
    label: 'Electric Blue',
    hex: '#0284C7',
    rgb: '2, 132, 199',
  },
  {
    key: 'lime',
    label: 'Cyber Lime',
    hex: '#65A30D',
    rgb: '101, 163, 13',
  },
  {
    key: 'purple',
    label: 'Neon Purple',
    hex: '#9333EA',
    rgb: '147, 51, 234',
  },
];

export const PROFILE_DATA = {
  brandLogo: 'rangga.',
  fullName: 'Rangga Syah Ghani Ashari',
  headlineRole: 'Media & Creative | Informatics Engineering',
  aboutRole: 'Graphic Designer • Web Developer • Social Media Creative',
  availability: 'Available for collaborate',
  email: 'ranggasyahghani@gmail.com',
  whatsappUrl: 'https://wa.me/6285159711915',
  whatsappDisplay: '+62 851-5971-1915',
  linkedinUrl: 'https://www.linkedin.com/in/ranggasyahghani/',
  instagramUrl: 'https://www.instagram.com/syahghani.psd/',
  instagramHandle: '@syahghani.psd',
  bio: 'Mahasiswa S1 Teknik Informatika di Jakarta Global University yang berfokus pada industri kreatif. Berpengalaman lebih dari 2 tahun dan dipercaya menangani 30+ proyek komersial maupun organisasi di bidang Desain Grafis, Fotografi, Website, dan Manajemen Sosial Media.',
  stats: [
    { label: 'Pengalaman', value: '2+ Tahun' },
    { label: 'Proyek Selesai', value: '30+ Proyek' },
    { label: 'Pendidikan', value: 'S1 Informatika JGU' },
  ],
};

export const HARD_SKILLS = [
  { name: 'Adobe Photoshop', group: 'Design' },
  { name: 'Illustrator', group: 'Design' },
  { name: 'Figma', group: 'Design' },
  { name: 'Canva', group: 'Design' },
  { name: 'Affinity', group: 'Design' },
  { name: 'HTML', group: 'Web & IT' },
  { name: 'CSS', group: 'Web & IT' },
  { name: 'JavaScript', group: 'Web & IT' },
  { name: 'WordPress', group: 'Web & IT' },
  { name: 'Mikrotik', group: 'Web & IT' },
  { name: 'Cisco', group: 'Web & IT' },
  { name: 'Linux', group: 'Web & IT' },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Graphic Design',
  'Web Dev',
  'Photography',
  'Social Media',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bni-event-design',
    title: 'Bank Negara Indonesia (BNI) - Event Creative Design',
    client: 'Bank Negara Indonesia (BNI)',
    category: 'Graphic Design',
    year: '2024',
    shortDesc:
      'Perancangan materi visual kreatif untuk kebutuhan event korporat BNI dengan standar brand guideline yang presisi.',
    fullDesc:
      'Bertanggung jawab merancang berbagai aset visual promosi dan kebutuhan acara untuk Bank Negara Indonesia (BNI). Mulai dari key visual, backdrop panggung, banner digital, hingga materi publikasi internal dengan tetap menjaga konsistensi identitas korporat.',
    role: 'Freelance Graphic Designer',
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Affinity'],
    deliverables: [
      'Event Key Visual & Backdrop',
      'Digital Banner & Poster Series',
      'Print-Ready Event Collateral',
    ],
    accentGradient: 'from-orange-500/25 via-amber-500/15 to-slate-900',
    badgeText: 'CORPORATE EVENT',
  },
  {
    id: 'temanfarmasi-social',
    title: '@Temanfarmasi (PT. Generasi Farma Kreatif) - Social Media Visuals',
    client: 'PT. Generasi Farma Kreatif',
    category: 'Social Media',
    year: '2024',
    shortDesc:
      'Desain konten edukasi kesehatan & farmasi yang komunikatif, modern, dan ramah audiens untuk feed & story Instagram.',
    fullDesc:
      'Mengelola tampilan visual akun @Temanfarmasi dengan pendekatan desain informatif (carousel edukasi, infografis kesehatan, dan template story) agar informasi farmasi yang kompleks mudah dipahami oleh audiens muda.',
    role: 'Social Media Graphic Designer',
    tools: ['Canva', 'Adobe Photoshop', 'Illustrator'],
    deliverables: [
      'Instagram Carousel & Infographics',
      'Brand Visual Consistency System',
      'Story & Campaign Templates',
    ],
    accentGradient: 'from-emerald-500/25 via-teal-500/15 to-slate-900',
    badgeText: 'HEALTHCARE MEDIA',
  },
  {
    id: 'its-day-2025',
    title: "IT's Day 2025 - Event Website & 10+ Merchandise",
    client: 'HIMATIF Jakarta Global University',
    category: 'Web Dev',
    year: '2025',
    shortDesc:
      'Pengembangan website informasi & registrasi event IT’s Day 2025 sekaligus desain 10+ merchandise resmi panitia & peserta.',
    fullDesc:
      'Menggabungkan keahlian Teknik Informatika dan Desain Grafis untuk membangun website landing page event IT’s Day 2025 yang responsif, serta merancang lebih dari 10 item merchandise seperti lanyard, kaos, totebag, stiker, dan ID card.',
    role: 'Web Developer & Creative Lead',
    tools: ['HTML', 'CSS', 'JavaScript', 'Illustrator', 'Photoshop'],
    deliverables: [
      'Responsive Event Landing Page',
      '10+ Official Merchandise Designs',
      'Event Identity & Digital Assets',
    ],
    accentGradient: 'from-blue-500/30 via-indigo-500/20 to-slate-900',
    badgeText: 'WEB + MERCH',
  },
  {
    id: 'wisuda-jgu-27',
    title: 'Wisuda JGU Ke-27 - Documentation (200+ Photos) & Digital Feeds',
    client: 'Jakarta Global University',
    category: 'Photography',
    year: '2025',
    shortDesc:
      'Liputan fotografi resmi Wisuda JGU Ke-27 dengan 200+ foto terkurasi serta produksi konten digital feeds pasca-acara.',
    fullDesc:
      'Menangkap momen-momen krusial prosesi Wisuda JGU Ke-27 secara profesional, melakukan kurasi dan color grading lebih dari 200 foto dokumentasi, serta mengolahnya menjadi konten publikasi digital feeds kampus.',
    role: 'Lead Photographer & Visual Editor',
    tools: ['DSLR/Mirrorless', 'Adobe Photoshop', 'Canva'],
    deliverables: [
      '200+ Curated & Color-Graded Photos',
      'Highlight Recap Feeds',
      'Official Campus Documentation',
    ],
    accentGradient: 'from-violet-500/25 via-purple-500/15 to-slate-900',
    badgeText: '200+ PHOTOS',
  },
  {
    id: 'jurnal-visual',
    title: 'Jurnal Visual - Content Planning & Social Media Design',
    client: 'Jurnal Visual',
    category: 'Social Media',
    year: '2024',
    shortDesc:
      'Perencanaan kalender konten, copywriting, dan eksekusi desain visual harian untuk meningkatkan engagement audiens.',
    fullDesc:
      'Bekerja sebagai Social Media Creative di Jurnal Visual dengan fokus pada content planning terstruktur, riset tren visual, penulisan caption persuasif, serta produksi aset grafis yang selaras dengan karakter brand.',
    role: 'Social Media Creative',
    tools: ['Adobe Photoshop', 'Canva', 'Content Planning'],
    deliverables: [
      'Monthly Content Calendar',
      'Visual Feed & Reels Cover Design',
      'Copywriting & Campaign Ideation',
    ],
    accentGradient: 'from-cyan-500/25 via-sky-500/15 to-slate-900',
    badgeText: 'CONTENT STRATEGY',
  },
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'jr-media-freelance',
    title: 'Jr. Media & Creative',
    organization: 'Freelance',
    period: 'Agu 2023 - Sekarang',
    type: 'Freelance',
    description:
      'Menangani 30+ proyek desain grafis, fotografi, pembuatan website, dan manajemen konten sosial media untuk klien komersial maupun institusi.',
    highlights: ['BNI Event Design', '@Temanfarmasi Visuals', '30+ Completed Projects'],
  },
  {
    id: 'computer-service',
    title: 'Computer & Laptop Service',
    organization: 'Freelance',
    period: 'Mei 2023 - Sekarang',
    type: 'Technical',
    description:
      'Diagnosa hardware & software, instalasi sistem operasi (Windows/Linux), optimasi performa, serta perbaikan perangkat komputer & laptop.',
    highlights: ['Hardware Diagnostics', 'OS & Linux Setup', 'Network Troubleshooting'],
  },
  {
    id: 'jurnal-visual-work',
    title: 'Social Media Creative',
    organization: 'Jurnal Visual',
    period: 'Mar 2024 - Jun 2024',
    type: 'Contract',
    description:
      'Merancang strategi konten visual, menyusun jadwal publikasi, serta memproduksi desain grafis dan copywriting untuk kebutuhan media sosial.',
    highlights: ['Content Planning', 'Visual Production', 'Copywriting'],
  },
  {
    id: 'binar-media',
    title: 'Data Entry & Social Media Admin',
    organization: 'PT. Binar Media Strategy',
    period: 'Des 2023 - Feb 2024',
    type: 'Internship / Contract',
    description:
      'Mengelola input data kampanye digital secara akurat serta membantu administrasi, penjadwalan, dan pemantauan akun media sosial klien.',
    highlights: ['Data Management', 'Social Media Admin', 'Campaign Reporting'],
  },
  {
    id: 'sma-arrahman',
    title: 'IT Support',
    organization: 'SMA Arrahman Depok',
    period: 'Des 2021 - Mar 2022',
    type: 'Internship',
    description:
      'Pemeliharaan perangkat komputer laboratorium, konfigurasi jaringan lokal (Mikrotik/Cisco), dan dukungan teknis operasional sekolah.',
    highlights: ['Lab Maintenance', 'Network Support', 'Troubleshooting'],
  },
];

export const ORGANIZATIONS: ExperienceItem[] = [
  {
    id: 'ukm-multimedia',
    title: 'Ketua Umum',
    organization: 'UKM Multimedia JGU',
    period: 'Okt 2025 - Sekarang',
    type: 'Leadership',
    description:
      'Memimpin arah strategis organisasi, mengoordinasikan divisi kreatif (desain, fotografi, videografi), serta menjalin kolaborasi proyek kampus.',
    highlights: ['Organizational Leadership', 'Creative Direction', 'Team Management'],
  },
  {
    id: 'himatif-jgu',
    title: 'Anggota PSDA & Medinfo',
    organization: 'HIMATIF JGU',
    period: '2024 - Sekarang',
    type: 'Organization',
    description:
      'Berkontribusi dalam pengembangan sumber daya anggota serta produksi konten informasi dan publikasi media Himpunan Mahasiswa Teknik Informatika.',
    highlights: ['Media & Information', 'Community Building', 'Event Publication'],
  },
  {
    id: 'seminar-zenith',
    title: 'Koordinator Kegiatan',
    organization: 'Seminar AI & Data Innovation Zenith',
    period: 'Des 2025',
    type: 'Committee',
    description:
      'Mengatur alur acara, koordinasi lintas divisi, dan memastikan kesiapan teknis pelaksanaan seminar inovasi AI & Data.',
    highlights: ['Event Rundown', 'Cross-Division Coordination', 'AI Seminar'],
  },
  {
    id: 'himatif-berbagi',
    title: 'Ketua Pelaksana',
    organization: 'HIMATIF Berbagi',
    period: 'Mar 2025',
    type: 'Committee',
    description:
      'Bertanggung jawab penuh atas perencanaan, penggalangan, hingga pelaksanaan program pengabdian masyarakat HIMATIF Berbagi.',
    highlights: ['Project Management', 'Social Impact', 'Team Leadership'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'bnsp-dm',
    title: 'BNSP Digital Marketing',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    period: '2023 - 2026',
    credentialNote: 'Kompetensi Nasional Strategi & Eksekusi Pemasaran Digital',
  },
  {
    id: 'bnsp-smm',
    title: 'BNSP Sosial Media Marketing',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    period: '2023 - 2026',
    credentialNote: 'Kompetensi Nasional Manajemen Konten & Kampanye Media Sosial',
  },
  {
    id: 'cisco-ccna7',
    title: 'Cisco Certification CCNA 7',
    issuer: 'Cisco Networking Academy',
    period: '2023 - 2026',
    credentialNote: 'Enterprise Networking, Security, and Automation',
  },
  {
    id: 'toeic-650',
    title: 'TOEIC English Certification',
    issuer: 'ETS / Official TOEIC',
    period: '2023',
    credentialNote: 'Score 650 (Intermediate-Upper Business Communication)',
  },
];

export const INITIAL_DRAGGABLES: DraggableItemConfig[] = [
  {
    id: 'drag-graphic',
    kind: 'badge',
    label: 'Graphic Design',
    defaultPos: { x: -335, y: -135 },
  },
  {
    id: 'drag-web',
    kind: 'badge',
    label: 'Web Dev',
    defaultPos: { x: 320, y: -125 },
  },
  {
    id: 'drag-photo',
    kind: 'badge',
    label: 'Photography',
    defaultPos: { x: -320, y: 125 },
  },
  {
    id: 'drag-social',
    kind: 'badge',
    label: 'Social Media',
    defaultPos: { x: 305, y: 120 },
  },
  {
    id: 'drag-star-1',
    kind: 'star',
    defaultPos: { x: 375, y: -10 },
  },
  {
    id: 'drag-pixel-1',
    kind: 'pixel',
    defaultPos: { x: -375, y: -5 },
  },
];
