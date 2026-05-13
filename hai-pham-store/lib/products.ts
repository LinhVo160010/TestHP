export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  sizes: string[];
  placeholderColor: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Wool Blazer",
    category: "Blazers",
    price: 299,
    description: "A timeless single-breasted wool blazer crafted for the modern gentleman. Cut from Italian wool with a clean silhouette that transitions effortlessly from boardroom to evening.",
    image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&q=80&fit=crop",
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    placeholderColor: "#2D3142",
  },
  {
    id: 2,
    name: "Slim Fit Dress Shirt",
    category: "Shirts",
    price: 89,
    description: "Egyptian cotton dress shirt with a refined slim fit and mother-of-pearl buttons. The ideal canvas for any formal or business-casual look.",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80&fit=crop",
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    placeholderColor: "#4A6FA5",
  },
  {
    id: 3,
    name: "Tailored Chino Pants",
    category: "Trousers",
    price: 119,
    description: "Stretch chino trousers with a clean tapered cut, perfect for any occasion. Wrinkle-resistant fabric keeps you sharp from morning to night.",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80&fit=crop",
    sizes: ['28', '30', '32', '34', '36', '38'],
    placeholderColor: "#8B7355",
  },
  {
    id: 4,
    name: "Merino Crew Sweater",
    category: "Knitwear",
    price: 149,
    description: "100% fine merino wool in a classic crew neck silhouette. Soft, warm, and enduring — a cornerstone of any refined wardrobe.",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80&fit=crop",
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    placeholderColor: "#5C4033",
  },
  {
    id: 5,
    name: "Classic Oxford Shirt",
    category: "Shirts",
    price: 95,
    description: "A heritage Oxford cloth button-down, updated with a modern fit for today's wardrobe. Versatile enough for the office, smart enough for dinner.",
    image: "https://images.unsplash.com/photo-1604644401890-0bd678c83788?w=800&q=80&fit=crop",
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    placeholderColor: "#607D8B",
  },
  {
    id: 6,
    name: "Dark Wash Slim Jeans",
    category: "Denim",
    price: 99,
    description: "Indigo selvedge denim with a contemporary slim leg. Dressed up with a blazer or down with a tee — the most versatile piece in your wardrobe.",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80&fit=crop",
    sizes: ['28', '30', '32', '34', '36', '38'],
    placeholderColor: "#1A237E",
  },
  {
    id: 7,
    name: "Linen Resort Shirt",
    category: "Shirts",
    price: 79,
    description: "Breathable linen in a relaxed camp-collar cut. Effortless warm-weather elegance — pair with tailored shorts or light trousers.",
    image: "https://images.unsplash.com/photo-1598522325074-042db73aa4e6?w=800&q=80&fit=crop",
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    placeholderColor: "#78909C",
  },
  {
    id: 8,
    name: "Double-Breasted Suit",
    category: "Suits",
    price: 599,
    description: "A commanding double-breasted suit in Italian wool. Six-button, peak lapel, fully canvassed. Make every entrance memorable.",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80&fit=crop",
    sizes: ['36', '38', '40', '42', '44', '46'],
    placeholderColor: "#263238",
  },
];

export function getProduct(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}
