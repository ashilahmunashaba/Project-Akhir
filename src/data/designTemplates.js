/**
 * Tahap 2 — 16 template kartu digital untuk halaman Pilih Desain.
 * Setiap kategori punya tepat dua desain dengan motif dan tone berbeda.
 */
export const designTemplates = [
  {
    id: "birthday-classic",
    name: "Ulang Tahun Klasik",
    category: "birthday",
    description: "Kertas gading hangat, anggun dan tenang.",
    motif: "classic",
    tone: "sand",
  },
  {
    id: "birthday-celebration",
    name: "Perayaan Ulang Tahun",
    category: "birthday",
    description: "Kegembiraan modern dalam rose yang lembut.",
    motif: "celebration",
    tone: "rose",
  },
  {
    id: "wedding-elegance",
    name: "Pernikahan Anggun",
    category: "wedding",
    description: "Bunga halus di atas kertas gading.",
    motif: "floral",
    tone: "stone",
  },
  {
    id: "wedding-romance",
    name: "Romansa Pernikahan",
    category: "wedding",
    description: "Bunga mekar dengan aksen biru pos.",
    motif: "bloom",
    tone: "rose",
  },
  {
    id: "graduation-classic",
    name: "Wisuda Klasik",
    category: "graduation",
    description: "Garis formal, detail biru yang rapi.",
    motif: "cap",
    tone: "sand",
  },
  {
    id: "graduation-modern",
    name: "Wisuda Modern",
    category: "graduation",
    description: "Tipografi bersih, percaya diri, sederhana.",
    motif: "type",
    tone: "sage",
  },
  {
    id: "timeless-love",
    name: "Cinta Abadi",
    category: "anniversary",
    description: "Kesetiaan klasik yang tak lekang waktu.",
    motif: "symmetry",
    tone: "blush",
  },
  {
    id: "romantic-moments",
    name: "Momen Romantis",
    category: "anniversary",
    description: "Rose lembut dengan detail yang penuh perhatian.",
    motif: "rose",
    tone: "peach",
  },
  {
    id: "grateful-classic",
    name: "Rasa Syukur Klasik",
    category: "thank-you",
    description: "Ucapan terima kasih dalam tipografi anggun.",
    motif: "letterpress",
    tone: "stone",
  },
  {
    id: "thank-you-floral",
    name: "Terima Kasih Bunga",
    category: "thank-you",
    description: "Bunga lembut di atas kertas gading.",
    motif: "sprig",
    tone: "sage",
  },
  {
    id: "golden-celebration",
    name: "Perayaan Emas",
    category: "congratulations",
    description: "Momen istimewa dengan kesan formal.",
    motif: "gold",
    tone: "sand",
  },
  {
    id: "modern-cheers",
    name: "Sorak Modern",
    category: "congratulations",
    description: "Garis bersih dan semangat yang cerah.",
    motif: "cheers",
    tone: "sky",
  },
  {
    id: "love-letter",
    name: "Surat Cinta",
    category: "love-friendship",
    description: "Sebuah catatan yang memang untukmu.",
    motif: "letter",
    tone: "lilac",
  },
  {
    id: "forever-friends",
    name: "Sahabat Selamanya",
    category: "love-friendship",
    description: "Bunga hangat untuk seorang sahabat.",
    motif: "ribbon",
    tone: "blush",
  },
  {
    id: "special-keepsake",
    name: "Kenangan Istimewa",
    category: "other",
    description: "Klasik dan tak pernah usang.",
    motif: "keepsake",
    tone: "blush",
  },
  {
    id: "simply-yours",
    name: "Milikmu Saja",
    category: "other",
    description: "Minimal, modern, dan personal.",
    motif: "minimal",
    tone: "peach",
  },
];

export function findDesignTemplate(id) {
  return designTemplates.find((template) => template.id === id);
}

export function templatesByCategory(category) {
  if (!category || category === "all") return designTemplates;
  return designTemplates.filter((template) => template.category === category);
}
