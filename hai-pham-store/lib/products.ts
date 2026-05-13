export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  placeholderColor: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Wool Blazer",
    category: "Blazers",
    price: 299,
    description: "A timeless single-breasted wool blazer crafted for the modern gentleman.",
    placeholderColor: "#2D3142",
  },
  {
    id: 2,
    name: "Slim Fit Dress Shirt",
    category: "Shirts",
    price: 89,
    description: "Egyptian cotton dress shirt with a refined slim fit and mother-of-pearl buttons.",
    placeholderColor: "#4A6FA5",
  },
  {
    id: 3,
    name: "Tailored Chino Pants",
    category: "Trousers",
    price: 119,
    description: "Stretch chino trousers with a clean tapered cut, perfect for any occasion.",
    placeholderColor: "#8B7355",
  },
  {
    id: 4,
    name: "Merino Crew Sweater",
    category: "Knitwear",
    price: 149,
    description: "100% fine merino wool in a classic crew neck silhouette. Soft, warm, enduring.",
    placeholderColor: "#5C4033",
  },
  {
    id: 5,
    name: "Classic Oxford Shirt",
    category: "Shirts",
    price: 95,
    description: "A heritage Oxford cloth button-down, updated with a modern fit for today's wardrobe.",
    placeholderColor: "#607D8B",
  },
  {
    id: 6,
    name: "Dark Wash Slim Jeans",
    category: "Denim",
    price: 99,
    description: "Indigo selvedge denim with a contemporary slim leg. Dress up or dress down.",
    placeholderColor: "#1A237E",
  },
  {
    id: 7,
    name: "Linen Resort Shirt",
    category: "Shirts",
    price: 79,
    description: "Breathable linen in a relaxed camp-collar cut. Effortless warm-weather elegance.",
    placeholderColor: "#78909C",
  },
  {
    id: 8,
    name: "Double-Breasted Suit",
    category: "Suits",
    price: 599,
    description: "A commanding double-breasted suit in Italian wool. Make every entrance memorable.",
    placeholderColor: "#263238",
  },
];
