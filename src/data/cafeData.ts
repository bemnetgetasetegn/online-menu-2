export interface CafeItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVegan?: boolean;
  isGlutenFree?: boolean;
  isOrganic?: boolean;
  caffeine?: 'none' | 'light' | 'medium' | 'high';
}

export const cafeCategories = [
  { id: "all", name: "All Items" },
  { id: "coffee", name: "Coffee & Espresso" },
  { id: "tea", name: "Tea & Specialty Drinks" },
  { id: "pastries", name: "Pastries & Baked Goods" },
  { id: "breakfast", name: "Breakfast" },
  { id: "lunch", name: "Lunch" },
  { id: "desserts", name: "Desserts" },
];

export const cafeItems: CafeItem[] = [
  // Coffee & Espresso
  {
    id: "1",
    name: "Single Origin Ethiopian",
    description: "Bright and floral notes with hints of bergamot and citrus. Light to medium roast from Yirgacheffe region.",
    price: 4.50,
    image: "https://images.unsplash.com/photo-1666873903780-396269c73a54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGVjaWFsdHklMjBjb2ZmZWUlMjBiZWFuc3xlbnwxfHx8fDE3NTg3MzU1MjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "coffee",
    isOrganic: true,
    caffeine: "high"
  },
  {
    id: "2",
    name: "House Blend Cappuccino",
    description: "Perfectly balanced espresso with steamed milk and rich foam. Our signature blend of Brazilian and Colombian beans.",
    price: 4.25,
    image: "https://images.unsplash.com/photo-1727850005779-1e24cac382d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRjaGElMjBsYXR0ZSUyMGFydHxlbnwxfHx8fDE3NTg3MzU1MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "coffee",
    caffeine: "high"
  },
  {
    id: "3",
    name: "Vanilla Latte",
    description: "Smooth espresso with steamed milk and house-made vanilla syrup. Topped with delicate latte art.",
    price: 5.25,
    image: "https://images.unsplash.com/photo-1727850005779-1e24cac382d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRjaGElMjBsYXR0ZSUyMGFydHxlbnwxfHx8fDE3NTg3MzU1MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "coffee",
    caffeine: "medium"
  },
  {
    id: "4",
    name: "Cold Brew",
    description: "Smooth, less acidic coffee steeped for 12 hours. Served over ice with optional house-made simple syrup.",
    price: 4.00,
    image: "https://images.unsplash.com/photo-1666873903780-396269c73a54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGVjaWFsdHklMjBjb2ZmZWUlMjBiZWFuc3xlbnwxfHx8fDE3NTg3MzU1MjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "coffee",
    caffeine: "medium"
  },

  // Tea & Specialty Drinks
  {
    id: "5",
    name: "Ceremonial Grade Matcha Latte",
    description: "Premium Japanese matcha whisked to perfection with steamed oat milk. Rich in antioxidants and natural energy.",
    price: 5.75,
    image: "https://images.unsplash.com/photo-1727850005779-1e24cac382d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRjaGElMjBsYXR0ZSUyMGFydHxlbnwxfHx8fDE3NTg3MzU1MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "tea",
    isVegan: true,
    isOrganic: true,
    caffeine: "medium"
  },
  {
    id: "6",
    name: "Earl Grey Supreme",
    description: "Classic bergamot blend enhanced with lavender and cornflower petals. Served with honey and lemon.",
    price: 3.50,
    image: "https://images.unsplash.com/photo-1727850005779-1e24cac382d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRjaGElMjBsYXR0ZSUyMGFydHxlbnwxfHx8fDE3NTg3MzU1MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "tea",
    isVegan: true,
    isOrganic: true,
    caffeine: "light"
  },
  {
    id: "7",
    name: "Golden Turmeric Latte",
    description: "Warming blend of turmeric, ginger, and spices with coconut milk. Anti-inflammatory and caffeine-free.",
    price: 4.75,
    image: "https://images.unsplash.com/photo-1727850005779-1e24cac382d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRjaGElMjBsYXR0ZSUyMGFydHxlbnwxfHx8fDE3NTg3MzU1MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "tea",
    isVegan: true,
    isOrganic: true,
    caffeine: "none"
  },

  // Pastries & Baked Goods
  {
    id: "8",
    name: "Almond Croissant",
    description: "Buttery, flaky pastry filled with almond cream and topped with sliced almonds. Baked fresh daily.",
    price: 3.95,
    image: "https://images.unsplash.com/photo-1622941367239-8acd68fa946d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwcGFzdHJpZXN8ZW58MXx8fHwxNzU4NzM1NTIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "pastries"
  },
  {
    id: "9",
    name: "Blueberry Lemon Scone",
    description: "Fresh blueberries and lemon zest in a tender, buttery scone. Served with clotted cream and jam.",
    price: 3.25,
    image: "https://images.unsplash.com/photo-1622941367239-8acd68fa946d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwcGFzdHJpZXN8ZW58MXx8fHwxNzU4NzM1NTIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "pastries"
  },
  {
    id: "10",
    name: "Vegan Banana Bread",
    description: "Moist and flavorful banana bread made with organic bananas and almond flour. Completely plant-based.",
    price: 2.75,
    image: "https://images.unsplash.com/photo-1622941367239-8acd68fa946d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwcGFzdHJpZXN8ZW58MXx8fHwxNzU4NzM1NTIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "pastries",
    isVegan: true,
    isGlutenFree: true
  },

  // Breakfast
  {
    id: "11",
    name: "Avocado Toast Supreme",
    description: "Smashed avocado on sourdough with cherry tomatoes, hemp seeds, and everything bagel seasoning.",
    price: 8.50,
    image: "https://images.unsplash.com/photo-1563045848-170d3bb67320?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwc2FuZHdpY2h8ZW58MXx8fHwxNzU4NzM1NTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "breakfast",
    isVegan: true
  },
  {
    id: "12",
    name: "Acai Bowl",
    description: "Organic acai blended with banana and berries. Topped with granola, coconut, and fresh fruit.",
    price: 9.75,
    image: "https://images.unsplash.com/photo-1620019989479-d52fcedd99fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNhbGFkJTIwYm93bHxlbnwxfHx8fDE3NTg2NzExNDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "breakfast",
    isVegan: true,
    isGlutenFree: true,
    isOrganic: true
  },
  {
    id: "13",
    name: "Greek Yogurt Parfait",
    description: "Creamy Greek yogurt layered with house-made granola, fresh berries, and local honey drizzle.",
    price: 6.95,
    image: "https://images.unsplash.com/photo-1620019989479-d52fcedd99fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNhbGFkJTIwYm93bHxlbnwxfHx8fDE3NTg2NzExNDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "breakfast",
    isGlutenFree: true
  },

  // Lunch
  {
    id: "14",
    name: "Grilled Chicken & Quinoa Bowl",
    description: "Herb-marinated grilled chicken with quinoa, roasted vegetables, and tahini dressing.",
    price: 12.50,
    image: "https://images.unsplash.com/photo-1620019989479-d52fcedd99fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNhbGFkJTIwYm93bHxlbnwxfHx8fDE3NTg2NzExNDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "lunch",
    isGlutenFree: true
  },
  {
    id: "15",
    name: "Artisan Turkey Club",
    description: "House-roasted turkey, applewood bacon, avocado, and greens on freshly baked sourdough.",
    price: 11.95,
    image: "https://images.unsplash.com/photo-1563045848-170d3bb67320?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwc2FuZHdpY2h8ZW58MXx8fHwxNzU4NzM1NTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "lunch"
  },
  {
    id: "16",
    name: "Mediterranean Wrap",
    description: "Hummus, grilled vegetables, feta, olives, and fresh herbs in a whole wheat tortilla.",
    price: 9.50,
    image: "https://images.unsplash.com/photo-1563045848-170d3bb67320?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwc2FuZHdpY2h8ZW58MXx8fHwxNzU4NzM1NTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "lunch"
  },

  // Desserts
  {
    id: "17",
    name: "Salted Caramel Cheesecake",
    description: "Rich NY-style cheesecake with house-made salted caramel sauce and graham cracker crust.",
    price: 5.95,
    image: "https://images.unsplash.com/photo-1622941367239-8acd68fa946d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwcGFzdHJpZXN8ZW58MXx8fHwxNzU4NzM1NTIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "desserts"
  },
  {
    id: "18",
    name: "Dark Chocolate Tart",
    description: "Decadent 70% dark chocolate ganache in a buttery tart shell. Garnished with fresh raspberries.",
    price: 4.75,
    image: "https://images.unsplash.com/photo-1622941367239-8acd68fa946d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwcGFzdHJpZXN8ZW58MXx8fHwxNzU4NzM1NTIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "desserts"
  }
];