export const BOOKS_DATA = [
  {
    id: 1,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    publication: "Celadon Books",
    price: 599,
    category: "Psychology Books",
    status: "Available",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400",
    summary: "A woman shoots her husband five times and then never speaks another word.",
    type: "Popular Books"
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    publication: "Avery",
    price: 450,
    category: "Study / Educational Books",
    status: "Issued",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=400",
    summary: "An easy and proven way to build good habits and break bad ones.",
    type: "New Books"
  },
  {
    id: 3,
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    publication: "Bantam Books",
    price: 750,
    category: "Science Books",
    status: "Available",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=400",
    summary: "Explores the origins and evolution of the universe.",
    type: "Favorite Books"
  },
  {
    id: 4,
    title: "Project Hail Mary",
    author: "Andy Weir",
    publication: "Ballantine Books",
    price: 650,
    category: "Science Books",
    status: "Available",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=400",
    summary: "A lone astronaut must save the earth from an existential threat.",
    type: "Popular Books"
  },
  {
    id: 5,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    publication: "Harriman House",
    price: 399,
    category: "Psychology Books",
    status: "Available",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1579621970795-87faff2f9050?auto=format&fit=crop&q=80&w=400",
    summary: "Timeless lessons on wealth, greed, and happiness.",
    type: "New Books"
  }
];

export const CATEGORIES = [
  "New Books", "Old Books", "Popular Books", "Favorite Books",
  "Computer Science Books", "Chemistry Books", "Physics Books",
  "Mathematics Books", "Psychology Books", "General Knowledge Books",
  "Marathi Books", "Science Books", "Kids Books", "Story Books",
  "Study / Educational Books"
];

export const STATS = [
  { label: "Total Books", value: 1250, color: "var(--primary)" },
  { label: "Total Authors", value: 450, color: "var(--secondary)" },
  { label: "Total Students", value: 3200, color: "var(--accent)" },
  { label: "Total Teachers", value: 180, color: "var(--danger)" }
];
