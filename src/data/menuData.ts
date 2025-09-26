import { MenuItem } from "../components/MenuCard";

export const menuItems: MenuItem[] = [
  // Appetizers
  {
    id: "1",
    name: "Bruschetta Trio",
    description: "Three varieties of our signature bruschetta with fresh tomatoes, basil, and mozzarella on toasted ciabatta",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1536739782508-c2388552aad3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcHBldGl6ZXIlMjBicnVzY2hldHRhfGVufDF8fHx8MTc1ODY4OTc1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "appetizers",
    isVegetarian: true
  },
  {
    id: "2",
    name: "Calamari Fritti",
    description: "Crispy fried squid rings served with marinara sauce and lemon aioli",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1536739782508-c2388552aad3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcHBldGl6ZXIlMjBicnVzY2hldHRhfGVufDF8fHx8MTc1ODY4OTc1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "appetizers"
  },

  // Salads
  {
    id: "3",
    name: "Caesar Salad",
    description: "Crisp romaine lettuce, parmesan cheese, garlic croutons, and our house-made Caesar dressing",
    price: 13.99,
    image: "https://images.unsplash.com/photo-1739436776460-35f309e3f887?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWVzYXIlMjBzYWxhZCUyMGZyZXNofGVufDF8fHx8MTc1ODcyMzc0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "salads",
    isVegetarian: true
  },
  {
    id: "4",
    name: "Mediterranean Bowl",
    description: "Fresh mixed greens, olives, feta cheese, cherry tomatoes, cucumber, and balsamic vinaigrette",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1739436776460-35f309e3f887?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWVzYXIlMjBzYWxhZCUyMGZyZXNofGVufDF8fHx8MTc1ODcyMzc0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "salads",
    isVegetarian: true,
    isGlutenFree: true
  },

  // Main Courses
  {
    id: "5",
    name: "Spaghetti Carbonara",
    description: "Traditional Roman pasta with pancetta, eggs, parmesan cheese, and freshly cracked black pepper",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1712746784296-e62c1cc7b1f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGRpc2glMjByZXN0YXVyYW50fGVufDF8fHx8MTc1ODcyMzc0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "mains"
  },
  {
    id: "6",
    name: "Grilled Atlantic Salmon",
    description: "Fresh salmon fillet grilled to perfection, served with roasted vegetables and lemon herb butter",
    price: 26.99,
    image: "https://images.unsplash.com/photo-1720514091975-a322721f0dc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc2FsbW9uJTIwZmlzaHxlbnwxfHx8fDE3NTg3MTgxMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "mains",
    isGlutenFree: true
  },
  {
    id: "7",
    name: "Bella Vista Burger",
    description: "Wagyu beef patty with truffle aioli, arugula, tomato, and aged cheddar on a brioche bun",
    price: 22.99,
    image: "https://images.unsplash.com/photo-1656439659132-24c68e36b553?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwYnVyZ2VyJTIwZm9vZHxlbnwxfHx8fDE3NTg3MjM3NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "mains"
  },
  {
    id: "8",
    name: "Ribeye Steak",
    description: "12oz prime ribeye steak grilled to your preference, served with garlic mashed potatoes and seasonal vegetables",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1602216475919-37336ceb4ad3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVhayUyMGRpbm5lciUyMG1lYXR8ZW58MXx8fHwxNzU4NjgyMjg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "mains",
    isGlutenFree: true
  },

  // Desserts
  {
    id: "9",
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake with molten center, served with vanilla gelato and berry coulis",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1736840334919-aac2d5af73e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBkZXNzZXJ0JTIwY2FrZXxlbnwxfHx8fDE3NTg3MTc4Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "desserts",
    isVegetarian: true
  },
  {
    id: "10",
    name: "Tiramisu",
    description: "Classic Italian dessert with coffee-soaked ladyfingers, mascarpone cream, and cocoa powder",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1736840334919-aac2d5af73e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBkZXNzZXJ0JTIwY2FrZXxlbnwxfHx8fDE3NTg3MTc4Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "desserts",
    isVegetarian: true
  },

  // Beverages
  {
    id: "11",
    name: "Negroni Sbagliato",
    description: "Campari, sweet vermouth, and prosecco served over ice with an orange peel",
    price: 14.00,
    image: "https://images.unsplash.com/photo-1652677050854-cf617a24b0d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmFmdCUyMGNvY2t0YWlsJTIwZHJpbmtzfGVufDF8fHx8MTc1ODczMjIzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "beverages"
  },
  {
    id: "12",
    name: "Aperol Spritz",
    description: "Aperol, prosecco, and soda water with an orange slice and fresh mint",
    price: 12.00,
    image: "https://images.unsplash.com/photo-1652677050854-cf617a24b0d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmFmdCUyMGNvY2t0YWlsJTIwZHJpbmtzfGVufDF8fHx8MTc1ODczMjIzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "beverages"
  }
];

export const menuCategories = [
  { id: "all", name: "All Items" },
  { id: "appetizers", name: "Appetizers" },
  { id: "salads", name: "Salads" },
  { id: "mains", name: "Main Courses" },
  { id: "desserts", name: "Desserts" },
  { id: "beverages", name: "Beverages" }
];