/**
 * Empat koleksi unggulan untuk homepage.
 * Ini adalah PLACEHOLDER yang dinyatakan jujur di UI: mockup stationery
 * dibuat dengan CSS/SVG, bukan aset template final dari tahap gallery.
 */
export const featuredTemplates = [
  {
    id: "timeless-collection",
    name: "The Timeless Collection",
    category: "Wedding · Anniversary",
    description: "Heirloom ivory with foil borders and botanical linework.",
    styles: ["Ivory", "Foil"],
    tone: "sand",
    variant: "timeless",
    sheetKicker: "Heirloom Stationery",
    sheetTitle: "Timeless",
    ornament: "flower-2",
  },
  {
    id: "romantic-collection",
    name: "The Romantic Collection",
    category: "Love · Wedding",
    description: "Cream paper, delicate florals, and a champagne satin bow.",
    styles: ["Floral", "Satin"],
    tone: "blush",
    variant: "romantic",
    sheetKicker: "Love Letters",
    sheetTitle: "Romantic",
    ornament: "heart",
  },
  {
    id: "celebration-collection",
    name: "The Celebration Collection",
    category: "Birthday · Congratulations",
    description: "Refined foil accents for joyful celebrations.",
    styles: ["Celebration", "Gold"],
    tone: "peach",
    variant: "celebration",
    sheetKicker: "Joyful Occasions",
    sheetTitle: "Celebrate",
    ornament: "sparkles",
  },
  {
    id: "minimalist-collection",
    name: "The Minimalist Collection",
    category: "Thank You · Everyday",
    description: "Fine rules, generous space, and quiet foil detail.",
    styles: ["Minimal", "Modern"],
    tone: "stone",
    variant: "minimalist",
    sheetKicker: "A Quiet Note",
    sheetTitle: "Minimal",
    ornament: "gem",
  },
];

export function findTemplate(id) {
  return featuredTemplates.find((template) => template.id === id);
}
