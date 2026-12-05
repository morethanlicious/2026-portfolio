export type Language = 'id' | 'en';

export const UI_COPY: Record<
  Language,
  {
    nav: {
      about: string;
      experience: string;
      contact: string;
    };
    hero: {
      availability: string;
      tagline: string;
      role: string;
      viewProjects: string;
      aboutMe: string;
      tips: string[];
    };
    about: {
      sectionLabel: string;
      headingPrefix: string;
      headingHighlight1: string;
      headingMiddle: string;
      headingHighlight2: string;
      bio: string;
      stats: { label: string; value: string }[];
      skillsTitle: string;
      toolsSuffix: string;
      bookCall: string;
      flipHint: string;
    };
    experience: {
      sectionLabel: string;
      title: string;
      subtitle: string;
      tabs: {
        works: string;
        work: string;
        organizations: string;
        certifications: string;
      };
      allCategory: string;
    };
    modal: {
      rolePrefix: string;
      galleryTitle: string;
      emptyGallery: string;
      deliverables: string;
      tools: string;
      discussPrompt: string;
      discussCta: string;
      close: string;
    };
    footer: {
      sectionLabel: string;
      title: string;
      subtitle: string;
      sendEmail: string;
      downloadCv: string;
      rights: string;
    };
  }
> = {
  id: {
    nav: {
      about: 'About',
      experience: 'Experience',
      contact: 'Contact Me',
    },
    hero: {
      availability: 'Available for collaborate',
      tagline: "Let's create impactful visual works together",
      role: 'Media & Creative | Informatics Engineering',
      viewProjects: 'Lihat Proyek',
      aboutMe: 'Tentang Saya',
      tips: [
        'Tip: Tangkap & geser elemen yang mengorbit di kanvas, dan elemen akan kembali otomatis ke orbit.',
        'Tip: Tarik 4 titik sudut kotak "Portfolio 2026" untuk memperbesar/memperkecil, ukuran % & px ikut terukur live!',
        'Tip: Di About Me, tarik & ayunkan ID Card 3D atau klik untuk membalik 180°.',
        'Tip: Klik ikon titik-titik di kiri toolbar bawah untuk melipat/minimize, atau geser toolbar bebas.',
        'Tip: Ganti 3 warna tema aksen secara live & nyalakan/matikan grid dari toolbar bawah.',
        'Tip: Klik kartu Featured Creative Work untuk melihat detail proyek dan galeri foto.',
      ],
    },
    about: {
      sectionLabel: '01 / About Me',
      headingPrefix: 'Menggabungkan logika ',
      headingHighlight1: 'Teknik Informatika',
      headingMiddle: ' dengan estetika ',
      headingHighlight2: 'Industri Kreatif.',
      bio: 'Mahasiswa S1 Teknik Informatika di Jakarta Global University yang berfokus pada industri kreatif. Berpengalaman lebih dari 2 tahun dan dipercaya menangani 30+ proyek komersial maupun organisasi di bidang Desain Grafis, Fotografi, Website, dan Manajemen Sosial Media.',
      stats: [
        { label: 'Pengalaman', value: '2+ Tahun' },
        { label: 'Proyek Selesai', value: '30+ Proyek' },
        { label: 'Pendidikan', value: 'S1 Informatika JGU' },
      ],
      skillsTitle: 'Hard Skills & Tech Stack',
      toolsSuffix: 'TOOLS',
      bookCall: 'Book a Call',
      flipHint: 'Geser atau klik kartu untuk membalik',
    },
    experience: {
      sectionLabel: '02 / Experience & Works',
      title: 'Experience',
      subtitle:
        'Eksplorasi karya kreatif pilihan, perjalanan kerja profesional, keterlibatan organisasi, hingga sertifikasi resmi.',
      tabs: {
        works: 'Featured Creative Work',
        work: 'Work Experience',
        organizations: 'Organization & Events',
        certifications: 'Certifications',
      },
      allCategory: 'All',
    },
    modal: {
      rolePrefix: 'Peran',
      galleryTitle: 'Project Gallery',
      emptyGallery: 'Belum ada foto galeri untuk proyek ini. Tambahkan foto melalui Admin Panel.',
      deliverables: 'Hasil Utama (Deliverables)',
      tools: 'Tools & Stack',
      discussPrompt: 'Tertarik membuat proyek serupa?',
      discussCta: 'Diskusi via WhatsApp',
      close: 'Tutup',
    },
    footer: {
      sectionLabel: '04 / Collaborate',
      title: "Let's create something amazing together!",
      subtitle:
        'Terbuka untuk proyek Desain Grafis, Pembuatan Website, Fotografi Event, Manajemen Sosial Media, maupun kesempatan magang & full-time.',
      sendEmail: 'Kirim Email',
      downloadCv: 'Download CV',
      rights: 'Hak cipta dilindungi.',
    },
  },
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      contact: 'Contact Me',
    },
    hero: {
      availability: 'Available for collaborate',
      tagline: "Let's create impactful visual works together",
      role: 'Media & Creative | Informatics Engineering',
      viewProjects: 'View Projects',
      aboutMe: 'About Me',
      tips: [
        'Tip: Catch & drag the orbiting canvas elements, and they will automatically return to orbit after release.',
        'Tip: Drag any corner handle of the "Portfolio 2026" box to resize it. Live % scale & px dimensions update in real time!',
        'Tip: In About Me, grab & swing the 3D ID Card or click it to flip 180°.',
        'Tip: Click the left dots icon on the bottom toolbar to fold/minimize it, or drag the toolbar anywhere.',
        'Tip: Switch between 3 live accent colors & toggle background grid lines from the bottom toolbar.',
        'Tip: Click any Featured Creative Work card to open its full details and photo gallery.',
      ],
    },
    about: {
      sectionLabel: '01 / About Me',
      headingPrefix: 'Blending ',
      headingHighlight1: 'Informatics Engineering',
      headingMiddle: ' logic with ',
      headingHighlight2: 'Creative Industry aesthetics.',
      bio: 'Undergraduate Informatics Engineering student at Jakarta Global University specializing in the creative industry. Over 2 years of experience and trusted to handle 30+ commercial and organizational projects across Graphic Design, Photography, Web Development, and Social Media Management.',
      stats: [
        { label: 'Experience', value: '2+ Years' },
        { label: 'Completed', value: '30+ Projects' },
        { label: 'Education', value: 'B.Sc. Informatics JGU' },
      ],
      skillsTitle: 'Hard Skills & Tech Stack',
      toolsSuffix: 'TOOLS',
      bookCall: 'Book a Call',
      flipHint: 'Drag to swing or click card to flip',
    },
    experience: {
      sectionLabel: '02 / Experience & Works',
      title: 'Experience',
      subtitle:
        'Explore selected creative works, professional work journey, organizational leadership, and official certifications.',
      tabs: {
        works: 'Featured Creative Work',
        work: 'Work Experience',
        organizations: 'Organization & Events',
        certifications: 'Certifications',
      },
      allCategory: 'All',
    },
    modal: {
      rolePrefix: 'Role',
      galleryTitle: 'Project Gallery',
      emptyGallery: 'No gallery photos yet for this project. Add photos via the Admin Panel.',
      deliverables: 'Key Deliverables',
      tools: 'Tools & Stack',
      discussPrompt: 'Interested in building a similar project?',
      discussCta: 'Discuss via WhatsApp',
      close: 'Close',
    },
    footer: {
      sectionLabel: '04 / Collaborate',
      title: "Let's create something amazing together!",
      subtitle:
        'Open for Graphic Design, Web Development, Event Photography, Social Media Management projects, as well as internship & full-time opportunities.',
      sendEmail: 'Send Email',
      downloadCv: 'Download CV',
      rights: 'All rights reserved.',
    },
  },
};

export const PROJECT_TRANSLATIONS_EN: Record<
  string,
  { shortDesc: string; fullDesc: string; role: string }
> = {
  'bni-event-design': {
    shortDesc:
      'Creative visual collateral design for Bank Negara Indonesia (BNI) corporate events with strict brand guideline precision.',
    fullDesc:
      'Responsible for designing promotional visual assets and event collateral for Bank Negara Indonesia (BNI), from key visuals, stage backdrops, digital banners, to internal publication materials while maintaining corporate brand consistency.',
    role: 'Freelance Graphic Designer',
  },
  'temanfarmasi-social': {
    shortDesc:
      'Communicative, modern, and audience-friendly healthcare & pharmacy educational visuals for Instagram feeds and stories.',
    fullDesc:
      'Managed the visual identity of @Temanfarmasi by crafting informative educational carousels, health infographics, and story templates so complex pharmacy topics stay approachable for young audiences.',
    role: 'Social Media Graphic Designer',
  },
  'its-day-2025': {
    shortDesc:
      "Responsive event information & registration website for IT's Day 2025 alongside 10+ official merchandise designs.",
    fullDesc:
      "Combined Informatics Engineering and Graphic Design skills to build a responsive IT's Day 2025 landing page and design over 10 official merchandise items including lanyards, t-shirts, tote bags, stickers, and ID cards.",
    role: 'Web Developer & Creative Lead',
  },
  'wisuda-jgu-27': {
    shortDesc:
      'Official photography coverage for JGU 27th Graduation with 200+ curated photos and post-event digital feed production.',
    fullDesc:
      'Captured key moments during the 27th JGU Graduation ceremony, curated and color-graded over 200 documentary photos, and produced official campus digital recap feeds.',
    role: 'Lead Photographer & Visual Editor',
  },
  'jurnal-visual': {
    shortDesc:
      'Content calendar planning, persuasive copywriting, and daily visual design execution to boost audience engagement.',
    fullDesc:
      'Worked as a Social Media Creative at Jurnal Visual focusing on structured content planning, visual trend research, persuasive caption copywriting, and brand-aligned graphic production.',
    role: 'Social Media Creative',
  },
};

export const EXPERIENCE_TRANSLATIONS_EN: Record<
  string,
  { title: string; period: string; description: string }
> = {
  'jr-media-freelance': {
    title: 'Jr. Media & Creative',
    period: 'Aug 2023 - Present',
    description:
      'Handled 30+ graphic design, photography, web development, and social media management projects for commercial clients and institutions.',
  },
  'computer-service': {
    title: 'Computer & Laptop Service',
    period: 'May 2023 - Present',
    description:
      'Hardware & software diagnostics, OS installation (Windows/Linux), performance optimization, and computer/laptop repair services.',
  },
  'jurnal-visual-work': {
    title: 'Social Media Creative',
    period: 'Mar 2024 - Jun 2024',
    description:
      'Designed visual content strategies, managed publishing schedules, and produced graphic assets and copywriting for social media.',
  },
  'binar-media': {
    title: 'Data Entry & Social Media Admin',
    period: 'Dec 2023 - Feb 2024',
    description:
      'Managed accurate digital campaign data entry and assisted with scheduling, administration, and monitoring of client social media accounts.',
  },
  'sma-arrahman': {
    title: 'IT Support',
    period: 'Dec 2021 - Mar 2022',
    description:
      'Maintained computer laboratory hardware, configured local networks (Mikrotik/Cisco), and provided operational technical support.',
  },
  'ukm-multimedia': {
    title: 'President (Ketua Umum)',
    period: 'Oct 2025 - Present',
    description:
      'Leading organizational strategy, coordinating creative divisions (design, photography, videography), and building campus project collaborations.',
  },
  'himatif-jgu': {
    title: 'HRD & Media Information Member',
    period: '2024 - Present',
    description:
      'Contributed to member development programs and produced informational media publications for the Informatics Engineering Student Association.',
  },
  'seminar-zenith': {
    title: 'Event Coordinator',
    period: 'Dec 2025',
    description:
      'Managed event rundown, cross-division coordination, and technical readiness for the AI & Data Innovation Zenith Seminar.',
  },
  'himatif-berbagi': {
    title: 'Chief Executive (Ketua Pelaksana)',
    period: 'Mar 2025',
    description:
      'Led end-to-end planning, fundraising, and execution of the HIMATIF Berbagi community outreach program.',
  },
};

export const CERT_TRANSLATIONS_EN: Record<string, { credentialNote: string }> = {
  'bnsp-dm': {
    credentialNote: 'National Competency in Digital Marketing Strategy & Execution',
  },
  'bnsp-smm': {
    credentialNote: 'National Competency in Social Media Content & Campaign Management',
  },
  'cisco-ccna7': {
    credentialNote: 'Enterprise Networking, Security, and Automation',
  },
  'toeic-650': {
    credentialNote: 'Score 650 (Upper-Intermediate Business Communication)',
  },
};
