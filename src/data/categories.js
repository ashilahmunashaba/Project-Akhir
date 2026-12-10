/**
 * Delapan kategori DEARLY.
 * Daftar ini satu-satunya sumber kategori yang dipakai homepage maupun
 * handler JavaScript.
 */
export const categories = [
  {
    id: "birthday",
    name: "Ulang Tahun",
    shortName: "Ulang Tahun",
    description: "Kartu hangat dengan aksen merah pos untuk hari yang istimewa.",
    icon: "cake-slice",
    tone: "sand",
  },
  {
    id: "wedding",
    name: "Pernikahan",
    shortName: "Pernikahan",
    description: "Detail bunga yang lembut untuk hari yang tak terlupakan.",
    icon: "heart",
    tone: "rose",
  },
  {
    id: "graduation",
    name: "Wisuda",
    shortName: "Wisuda",
    description: "Kenangan rapi untuk babak baru kehidupan.",
    icon: "graduation-cap",
    tone: "sage",
  },
  {
    id: "anniversary",
    name: "Ulang Tahun Pernikahan",
    shortName: "Anniversary",
    description: "Desain abadi untuk kenangan yang terus dirawat.",
    icon: "gem",
    tone: "blush",
  },
  {
    id: "thank-you",
    name: "Terima Kasih",
    shortName: "Terima Kasih",
    description: "Cara kecil yang tulus untuk mengucapkan terima kasih.",
    icon: "hand-heart",
    tone: "stone",
  },
  {
    id: "congratulations",
    name: "Selamat",
    shortName: "Selamat",
    description: "Rayakan setiap pencapaian yang bermakna.",
    icon: "party-popper",
    tone: "peach",
  },
  {
    id: "love-friendship",
    name: "Cinta & Persahabatan",
    shortName: "Cinta & Sahabat",
    description: "Sebuah gestur kecil untuk seseorang yang berarti.",
    icon: "users",
    tone: "lilac",
  },
  {
    id: "other",
    name: "Momen Lainnya",
    shortName: "Momen Lain",
    description: "Kartu indah untuk semua momen lainnya.",
    icon: "sparkles",
    tone: "sand",
  },
];

export function findCategory(id) {
  return categories.find((category) => category.id === id);
}
