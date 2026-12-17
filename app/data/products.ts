
export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description: "Lightweight running shoes with a breathable upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description: "Compact earbuds with noise cancellation.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "nova-watch",
    name: "Nova Watch",
    tagline: "Smart tracking for everyday life.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#42bda5",
    description: "A smart watch for tracking daily activity.",
    specs: ["Heart rate tracking", "Sleep tracking", "Water resistant", "Touch display"],
  },
  {
    id: "orbit-speaker",
    name: "Orbit Speaker",
    tagline: "Big sound in a compact design.",
    price: 149,
    category: "Audio",
    emoji: "🔊",
    accent: "#ff9b71",
    description: "Portable speaker with powerful sound.",
    specs: ["Bluetooth 5.3", "12h battery", "USB-C charging", "Portable design"],
  },
  {
    id: "spark-charger",
    name: "Spark Charger",
    tagline: "Fast charging wherever you go.",
    price: 49,
    category: "Gadgets",
    emoji: "🔋",
    accent: "#f2c94c",
    description: "A compact charger for your everyday devices.",
    specs: ["Fast charging", "USB-C port", "Compact design", "Travel friendly"],
  },
  {
    id: "cloud-step",
    name: "Cloud Step",
    tagline: "Comfort meets everyday style.",
    price: 119,
    category: "Sneakers",
    emoji: "👟",
    accent: "#ff8fab",
    description: "Comfortable sneakers designed for daily use.",
    specs: ["Soft cushioning", "Breathable fabric", "Flexible sole", "Unisex sizing"],
  },
  {
    id: "fit-band",
    name: "Fit Band",
    tagline: "Keep your daily activity in check.",
    price: 79,
    category: "Wearables",
    emoji: "⌚",
    accent: "#6fcf97",
    description: "A lightweight fitness band for daily tracking.",
    specs: ["Activity tracking", "Step counter", "Sleep tracking", "Long battery life"],
  },
  {
    id: "pixel-lamp",
    name: "Pixel Lamp",
    tagline: "Light up your workspace.",
    price: 59,
    category: "Gadgets",
    emoji: "💡",
    accent: "#bb8fce",
    description: "A stylish desk lamp for your workspace.",
    specs: ["LED lighting", "Adjustable brightness", "Touch control", "Modern design"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
