// Centralized configuration for Open Jasa, Sewa Laptop, and My Projek
// Edit file ini untuk mengubah nomor WA, daftar jasa, harga, atau daftar projek.

export const WHATSAPP_NUMBER = '62895704294747';

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'Semua' },
  { id: 'sewa', label: 'Sewa' },
  { id: 'dokumen', label: 'Dokumen & Surat' },
  { id: 'desain', label: 'Desain & Web' },
];

export const LAPTOP_RENTAL_CONFIG = {
  hourlyRate: 15000,
  dailyRate: 200000,
  timePresets: [
    { id: '07-10', label: '07.00 - 10.00', start: '07:00', end: '10:00' },
    { id: '10-13', label: '10.00 - 13.00', start: '10:00', end: '13:00' },
    { id: '13-16', label: '13.00 - 16.00', start: '13:00', end: '16:00' },
    { id: '16-19', label: '16.00 - 19.00', start: '16:00', end: '19:00' },
  ],
};

export const SERVICES = [
  {
    id: 'sewa-laptop',
    title: 'Sewa Laptop',
    category: 'sewa',
    badge: '15k/jam • 200k/hari',
    shortDesc: 'Sewa per jam atau harian untuk tugas, presentasi, dan kerja.',
    theme: 'sage',
    isLaptopRental: true,
    featured: true,
    iconType: 'laptop',
  },
  {
    id: 'turnitin',
    title: 'Cek Turnitin',
    category: 'dokumen',
    badge: 'No Repository',
    shortDesc: 'Cek plagiarisme cepat & aman (no-repo) lengkap dengan hasil PDF.',
    theme: 'teal',
    iconType: 'shield',
    optionsLabel: 'Pilih Kebutuhan',
    options: ['1x Cek Turnitin', 'Paket Revisi (2-3x Cek)', 'Cek Cepat / Urgent'],
    notePlaceholder: 'Contoh: File skripsi bab 1-3, butuh hasil malam ini...',
  },
  {
    id: 'rapikan-dokumen',
    title: 'Rapikan Dokumen',
    category: 'dokumen',
    badge: 'Word / Docs',
    shortDesc: 'Perapian margin, spasi, heading, daftar isi otomatis & tata letak.',
    theme: 'warm',
    iconType: 'doc',
    optionsLabel: 'Pilih Detail Layanan',
    multiSelect: true,
    options: ['Rapikan Margin & Spasi', 'Daftar Isi Otomatis', 'Daftar Gambar/Tabel', 'Header & Footer'],
    notePlaceholder: 'Contoh: Makalah/skripsi ±40 halaman, format kampus...',
  },
  {
    id: 'nomor-halaman',
    title: 'Nomor Halaman',
    category: 'dokumen',
    badge: 'Romawi & Angka',
    shortDesc: 'Atur penomoran halaman berbeda tiap bab (i, ii, 1, 2, posisi kanan/bawah).',
    theme: 'olive',
    iconType: 'pages',
    optionsLabel: 'Format Halaman',
    options: ['Romawi + Angka (Skripsi/Makalah)', 'Angka Biasa', 'Beda Posisi Halaman Bab Baru'],
    notePlaceholder: 'Contoh: Cover tanpa nomor, kata pengantar romawi, bab 1 angka...',
  },
  {
    id: 'daftar-pustaka',
    title: 'Daftar Pustaka',
    category: 'dokumen',
    badge: 'APA • IEEE • Mendeley',
    shortDesc: 'Rapikan sitasi & daftar pustaka manual atau Mendeley/Zotero.',
    theme: 'teal',
    iconType: 'book',
    optionsLabel: 'Style Referensi',
    options: ['APA Style', 'IEEE Style', 'Chicago / MLA', 'Setup Mendeley / Zotero'],
    notePlaceholder: 'Contoh: Sekitar 25 sumber jurnal & buku, format APA 7th...',
  },
  {
    id: 'buat-surat',
    title: 'Buat Surat & Sejenisnya',
    category: 'dokumen',
    badge: 'Resmi & Umum',
    shortDesc: 'Surat lamaran kerja, surat izin, undangan resmi, surat organisasi, dll.',
    theme: 'rose',
    iconType: 'mail',
    optionsLabel: 'Jenis Dokumen',
    options: ['Surat Lamaran Kerja', 'Surat Izin / Keterangan', 'Surat Resmi / Organisasi', 'Dokumen Sejenis Lainnya'],
    notePlaceholder: 'Contoh: Surat lamaran kerja posisi admin + CV sederhana...',
  },
  {
    id: 'buku-panduan',
    title: 'Buku Panduan',
    category: 'dokumen',
    badge: 'Layout & Desain',
    shortDesc: 'Pembuatan & layout buku panduan acara, modul, atau guidebook rapi.',
    theme: 'sage',
    iconType: 'guide',
    optionsLabel: 'Cakupan Jasa',
    options: ['Layout + Desain Cover', 'Rapikan Isi & Tata Letak', 'Full Buat + Desain'],
    notePlaceholder: 'Contoh: Buku panduan kegiatan/event ±15 halaman...',
  },
  {
    id: 'proposal-sponsor',
    title: 'Proposal Sponsor',
    category: 'dokumen',
    badge: 'Event & Organisasi',
    shortDesc: 'Susun & desain proposal sponsorship menarik untuk acara atau kampus.',
    theme: 'warm',
    iconType: 'proposal',
    optionsLabel: 'Jenis Proposal',
    options: ['Proposal Sponsorship (Full Desain)', 'TOR / Surat Pengantar Sponsor', 'Revisi & Layout Proposal'],
    notePlaceholder: 'Contoh: Proposal sponsor acara seminar, butuh format PDF siap kirim...',
  },
  {
    id: 'design-figma',
    title: 'Jasa Design in Figma',
    category: 'desain',
    badge: 'UI/UX & Prototype',
    shortDesc: 'Desain UI/UX website atau aplikasi mobile, wireframe & prototype Figma.',
    theme: 'teal',
    iconType: 'figma',
    optionsLabel: 'Pilih Kebutuhan',
    options: ['UI/UX Website', 'UI/UX Mobile App', 'Wireframe & Prototype', 'Slide / Konten di Figma'],
    notePlaceholder: 'Contoh: Desain UI 5 halaman untuk tugas kuliah/aplikasi...',
  },
  {
    id: 'web-design',
    title: 'Web Design',
    category: 'desain',
    badge: 'Landing Page & Bio',
    shortDesc: 'Pembuatan tampilan website aesthetic, portofolio, link bio, atau UMKM.',
    theme: 'sage',
    iconType: 'web',
    optionsLabel: 'Jenis Website',
    options: ['Link Bio / Portofolio', 'Landing Page Produk/Jasa', 'Web Tugas / Company Profile'],
    notePlaceholder: 'Contoh: Web landing page warna pastel untuk jualan/portofolio...',
  },
  {
    id: 'kartu-ucapan',
    title: 'Kartu Ucapan Ulang Tahun',
    category: 'desain',
    badge: 'Digital & Web',
    shortDesc: 'Kartu ucapan ulang tahun custom foto, ilustrasi & ucapan spesial.',
    theme: 'rose',
    iconType: 'gift',
    optionsLabel: 'Format Kartu',
    options: ['Kartu Digital (PNG/PDF Siap Cetak)', 'Web Ucapan Interaktif', 'Kartu + Kolase Foto'],
    notePlaceholder: 'Contoh: Untuk sahabat/pacar, tema sage green + 3 foto...',
  },
];

export const PROJECTS = [
  {
    id: 'proj-linktree',
    title: 'Aesthetic Link Bio & Photobooth',
    category: 'Web Design',
    status: 'Template',
    summary: 'Web link-in-bio interaktif dengan fitur photobooth strip 3 frame & download otomatis.',
    tools: ['React', 'CSS Aesthetic', 'html2canvas'],
    previewTheme: 'sage',
    url: '', // Isi link demo/repo jika sudah ada, misal 'https://...'
  },
  {
    id: 'proj-figma-ui',
    title: 'UI/UX Mobile App Design',
    category: 'Design in Figma',
    status: 'Template',
    summary: 'Desain antarmuka aplikasi modern lengkap dengan design system, komponen & prototype.',
    tools: ['Figma', 'UI/UX', 'Prototype'],
    previewTheme: 'teal',
    url: '',
  },
  {
    id: 'proj-proposal',
    title: 'Proposal Sponsor & Buku Panduan',
    category: 'Dokumen & Layout',
    status: 'Template',
    summary: 'Layout proposal sponsorship dan guidebook event dengan tipografi bersih dan siap cetak.',
    tools: ['Canva', 'Word', 'Editorial Layout'],
    previewTheme: 'warm',
    url: '',
  },
  {
    id: 'proj-birthday',
    title: 'Birthday Greeting Card & Web',
    category: 'Kartu Ucapan',
    status: 'Template',
    summary: 'Kartu ucapan ulang tahun digital bertema pastel scrapbooking dengan animasi manis.',
    tools: ['Figma', 'Web Card', 'Custom Illustration'],
    previewTheme: 'rose',
    url: '',
  },
];

export function formatRupiah(amount) {
  return `Rp ${Number(amount).toLocaleString('id-ID')}`;
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
