// src/utils/constants.js
export const socialLinks = [
  { name: 'Facebook', url: 'https://facebook.com/rumahmewah', icon: 'Facebook' },
  { name: 'Twitter', url: 'https://twitter.com/rumahmewah', icon: 'Twitter' },
  { name: 'Instagram', url: 'https://instagram.com/rumahmewah', icon: 'Instagram' },
  { name: 'LinkedIn', url: 'https://linkedin.com/company/rumahmewah', icon: 'Linkedin' },
];

export const servicesData = [
  {
    title: 'Desain Arsitektur Eksklusif',
    description: 'Menciptakan desain rumah yang unik dan personal, mencerminkan gaya hidup mewah Anda.',
    imageUrl: '/images/gallery-1.svg',
    features: [
      'Konsep Desain Kustom',
      'Visualisasi 3D Realistis',
      'Perencanaan Ruang Optimal',
      'Integrasi Teknologi Cerdas',
    ],
  },
  {
    title: 'Konstruksi Premium',
    description: 'Membangun dengan material terbaik dan standar kualitas tertinggi untuk hunian yang tahan lama.',
    imageUrl: '/images/gallery-2.svg',
    features: [
      'Manajemen Proyek Profesional',
      'Pengawasan Kualitas Ketat',
      'Material Berkelas Dunia',
      'Penyelesaian Tepat Waktu',
    ],
  },
  {
    title: 'Desain Interior Mewah',
    description: 'Menghadirkan sentuhan elegan dan fungsionalitas di setiap sudut interior rumah Anda.',
    imageUrl: '/images/gallery-3.svg',
    features: [
      'Pemilihan Furnitur Eksklusif',
      'Pencahayaan Artistik',
      'Material Finishing Premium',
      'Penataan Ruang Harmonis',
    ],
  },
  {
    title: 'Lanskap & Eksterior',
    description: 'Menciptakan taman dan area eksterior yang menawan, melengkapi kemewahan hunian Anda.',
    imageUrl: '/images/gallery-4.svg',
    features: [
      'Desain Taman Tropis/Modern',
      'Kolam Renang Infinity',
      'Area Bersantai Outdoor',
      'Pencahayaan Eksterior',
    ],
  },
  {
    title: 'Renovasi & Restorasi',
    description: 'Mengubah properti lama menjadi hunian mewah modern dengan mempertahankan nilai sejarahnya.',
    imageUrl: '/images/gallery-5.svg',
    features: [
      'Analisis Struktur Mendalam',
      'Peningkatan Estetika',
      'Modernisasi Fasilitas',
      'Peningkatan Nilai Properti',
    ],
  },
  {
    title: 'Konsultasi Properti',
    description: 'Memberikan saran ahli dalam investasi dan pengembangan properti mewah.',
    imageUrl: '/images/gallery-6.svg',
    features: [
      'Analisis Pasar Properti',
      'Studi Kelayakan Proyek',
      'Strategi Investasi',
      'Bantuan Hukum Properti',
    ],
  },
];

export const testimonialsData = [
  {
    name: 'Bapak Hendra Wijaya',
    title: 'Pengusaha',
    quote: 'Rumah Mewah benar-benar mewujudkan impian saya. Desainnya luar biasa, kualitas bangunannya tak tertandingi. Sangat direkomendasikan!',
  },
  {
    name: 'Ibu Dian Lestari',
    title: 'Arsitek',
    quote: 'Sebagai seorang arsitek, saya sangat menghargai detail dan presisi dalam setiap proyek Rumah Mewah. Mereka adalah yang terbaik di kelasnya.',
  },
  {
    name: 'Dr. Surya Pratama',
    title: 'Dokter Spesialis',
    quote: 'Pelayanan yang sangat profesional dan personal. Tim Rumah Mewah memahami setiap kebutuhan saya dan menyajikannya dengan sempurna.',
  },
];

export const teamMembers = [
  {
    name: 'Andi Pratama',
    position: 'CEO & Founder',
    bio: 'Visioner di balik Rumah Mewah, dengan pengalaman lebih dari 20 tahun di industri properti mewah.',
    imageUrl: '/images/gallery-1.svg', // Placeholder
  },
  {
    name: 'Siti Rahayu',
    position: 'Chief Architect',
    bio: 'Arsitek pemenang penghargaan dengan portofolio desain inovatif dan berkelanjutan.',
    imageUrl: '/images/gallery-2.svg', // Placeholder
  },
  {
    name: 'Budi Santoso',
    position: 'Head of Construction',
    bio: 'Ahli konstruksi dengan rekam jejak proyek-proyek besar yang sukses dan berkualitas tinggi.',
    imageUrl: '/images/gallery-3.svg', // Placeholder
  },
  {
    name: 'Dewi Kusuma',
    position: 'Interior Designer',
    bio: 'Desainer interior kreatif yang mengubah ruang menjadi karya seni fungsional dan elegan.',
    imageUrl: '/images/gallery-4.svg', // Placeholder
  },
];

export const valuesData = [
  {
    title: 'Keunggulan',
    description: 'Kami berkomitmen pada standar kualitas tertinggi dalam setiap aspek pekerjaan kami, dari desain hingga penyelesaian.',
  },
  {
    title: 'Inovasi',
    description: 'Kami terus mencari solusi dan teknologi terbaru untuk menciptakan hunian yang modern, efisien, dan futuristik.',
  },
  {
    title: 'Integritas',
    description: 'Kami beroperasi dengan transparansi, kejujuran, dan etika bisnis yang kuat dalam setiap interaksi.',
  },
];

export const pricingPlans = [
  {
    name: 'Basic',
    price: 'Rp 50 Juta',
    unit: 'Desain',
    description: 'Paket dasar untuk konsultasi desain awal dan konsep.',
    features: [
      'Konsultasi Awal',
      'Konsep Desain 2D',
      'Estimasi Biaya Proyek',
      '1x Revisi Desain',
    ],
  },
  {
    name: 'Standard',
    price: 'Rp 250 Juta',
    unit: 'Desain & Perencanaan',
    description: 'Paket lengkap untuk desain arsitektur dan perencanaan detail.',
    features: [
      'Semua dari Basic',
      'Desain Arsitektur Lengkap',
      'Visualisasi 3D Eksterior',
      'Rencana Teknis Bangunan',
      '3x Revisi Desain',
    ],
  },
  {
    name: 'Premium',
    price: 'Rp 1 Miliar+',
    unit: 'Proyek',
    description: 'Solusi menyeluruh dari desain hingga konstruksi kunci-siap.',
    features: [
      'Semua dari Standard',
      'Manajemen Proyek Penuh',
      'Konstruksi Kunci-Siap',
      'Desain Interior & Lanskap',
      'Dukungan Purna Jual',
    ],
  },
];

export const galleryImages = [
  { src: '/images/gallery-1.svg', alt: 'Luxury Home Exterior 1', title: 'Modern Villa', description: 'Desain eksterior modern dengan sentuhan tropis.', category: 'Exterior' },
  { src: '/images/gallery-2.svg', alt: 'Luxury Home Interior 1', title: 'Elegant Living Room', description: 'Ruang tamu mewah dengan pencahayaan alami.', category: 'Interior' },
  { src: '/images/gallery-3.svg', alt: 'Luxury Home Landscape 1', title: 'Infinity Pool View', description: 'Kolam renang tanpa batas dengan pemandangan kota.', category: 'Landscape' },
  { src: '/images/gallery-4.svg', alt: 'Luxury Home Exterior 2', title: 'Classic Mansion', description: 'Mansion klasik dengan arsitektur megah.', category: 'Exterior' },
  { src: '/images/gallery-5.svg', alt: 'Luxury Home Interior 2', title: 'Gourmet Kitchen', description: 'Dapur modern lengkap dengan peralatan canggih.', category: 'Interior' },
  { src: '/images/gallery-6.svg', alt: 'Luxury Home Landscape 2', title: 'Zen Garden', description: 'Taman bergaya Zen untuk relaksasi.', category: 'Landscape' },
  { src: '/images/gallery-1.svg', alt: 'Luxury Home Interior 3', title: 'Master Bedroom', description: 'Kamar tidur utama yang luas dan nyaman.', category: 'Interior' },
  { src: '/images/gallery-2.svg', alt: 'Luxury Home Exterior 3', title: 'Coastal Retreat', description: 'Rumah tepi pantai dengan pemandangan laut.', category: 'Exterior' },
  { src: '/images/gallery-3.svg', alt: 'Luxury Home Landscape 3', title: 'Rooftop Garden', description: 'Taman di atap dengan area bersantai.', category: 'Landscape' },
];