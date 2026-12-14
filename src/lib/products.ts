export type Category = "Russian Dolls" | "Animals" | "Winter Fun";

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  /** Path inside /public */
  image: string;
  badge?: "New" | "Bestseller" | "Limited";
}

export const CATEGORIES: Category[] = ["Russian Dolls", "Animals", "Winter Fun"];

export const FREE_SHIPPING_THRESHOLD = 40;

export const PRODUCTS: Product[] = [
  {
    id: "red-squirrel",
    name: "Red Squirrel with Acorn",
    category: "Animals",
    price: 9,
    description: "Glossy red clay squirrel hugging a big brown acorn. Hangs on a silver ring and loves a green branch.",
    image: "/images/squirrel.jpg",
    badge: "Bestseller",
  },
  {
    id: "red-polka-doll",
    name: "Russian Doll, Red Polka Dots",
    category: "Russian Dolls",
    price: 7,
    description: "Russian doll red polka dot christmas toy. A rosy-cheeked matryoshka in a spotted scarf and sparkly dress.",
    image: "/images/red-doll.jpg",
    badge: "Bestseller",
  },
  {
    id: "blue-coat-doll",
    name: "Russian Doll, Blue Winter Coat",
    category: "Russian Dolls",
    price: 8,
    description: "Russian doll blue coat christmas toy. Cosy hood, white fur trim, tiny snowflake dots and white mittens.",
    image: "/images/blue-doll.jpg",
    badge: "New",
  },
  {
    id: "fly-agaric",
    name: "Fly Agaric Mushroom",
    category: "Winter Fun",
    price: 6,
    description: "The classic red toadstool with snowy white spots. A fairytale forest charm for your tree.",
    image: "/images/mushroom.jpg",
  },
  {
    id: "flower-goose",
    name: "Flower Goose",
    category: "Animals",
    price: 7,
    description: "A white clay goose with a hand-painted garland of red and blue flowers and bright red feet.",
    image: "/images/goose.jpg",
    badge: "New",
  },
  {
    id: "acorn-chick",
    name: "Pink Chick in an Acorn Hat",
    category: "Animals",
    price: 6,
    description: "A sweet little pink chick with a yellow beak, wearing a glossy brown acorn cap.",
    image: "/images/pink-chick.jpg",
  },
  {
    id: "santa-snowman",
    name: "Santa Hat Snowman",
    category: "Winter Fun",
    price: 6,
    description: "A cheerful white snowman in a pointed red hat with a big red nose and coal-black buttons.",
    image: "/images/snowman.jpg",
  },
  {
    id: "gold-trim-doll",
    name: "Russian Doll, Red Coat with Gold",
    category: "Russian Dolls",
    price: 8,
    description: "Russian doll red coat christmas toy. A rosy-cheeked girl in a red hooded coat edged with golden trim.",
    image: "/images/gold-trim-doll.jpg",
    badge: "Limited",
  },
  {
    id: "spotted-pup",
    name: "Black & White Spotted Pup",
    category: "Animals",
    price: 9,
    description: "A calm sitting pup in glossy black and white with pink ears and a sweet little nose.",
    image: "/images/spotted-pup.jpg",
  },
  {
    id: "pink-doll",
    name: "Russian Doll, Pink with Gold Bow",
    category: "Russian Dolls",
    price: 7,
    description: "Russian doll pink color christmas toy. A white headscarf, golden polka dots and a shimmering gold bow.",
    image: "/images/pink-doll.jpg",
    badge: "Bestseller",
  },
  {
    id: "hedgehog-flower",
    name: "Hedgehog with Blue Flower",
    category: "Animals",
    price: 10,
    description: "A rosy hedgehog with swirly black-and-white spikes, holding a little blue flower.",
    image: "/images/hedgehog.jpg",
    badge: "Limited",
  },
  {
    id: "overalls-mouse",
    name: "Mouse in Blue Overalls",
    category: "Animals",
    price: 8,
    description: "A big-eared grey mouse in blue overalls with yellow buttons and a curious look.",
    image: "/images/mouse.jpg",
  },
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}
