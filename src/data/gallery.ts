export type GalleryCategory =
  | "All"
  | "Food"
  | "Interiors"
  | "Dining Tables"
  | "Kitchen"
  | "People";

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  aspect: "wide" | "tall" | "square";
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "hero-table",
    src: "/images/hero-spread.jpg",
    alt: "Basil & Brick evening table spread with wood-fired pizza, skewers, burrata, and citrus spritzes",
    caption: "Weekend spreads built for sharing around the table.",
    category: "Food",
    aspect: "wide",
  },
  {
    id: "warm-interior",
    src: "/images/story-interior.jpg",
    alt: "Warm exposed terracotta brick dining room with deep olive banquettes and glowing pendant lights",
    caption: "Exposed terracotta brick, olive leather, and warm evening light.",
    category: "Interiors",
    aspect: "wide",
  },
  {
    id: "table-detail",
    src: "/images/gallery-table-detail.jpg",
    alt: "Sunlit corner oak dining table with olive linen napkins, stoneware, and fresh basil",
    caption: "Sunlit corner tables set with stoneware and fresh basil.",
    category: "Dining Tables",
    aspect: "tall",
  },
  {
    id: "open-kitchen",
    src: "/images/gallery-kitchen.jpg",
    alt: "Chefs in olive aprons plating wood-fired dishes at the open kitchen pass in front of a glowing brick oven",
    caption: "Straight from the brick oven to the open pass.",
    category: "Kitchen",
    aspect: "square",
  },
  {
    id: "friends-dining",
    src: "/images/gallery-friends.jpg",
    alt: "Friends laughing and clinking citrus spritzes over shared pizza and small plates",
    caption: "Good food, unhurried pours, and lively evenings with friends.",
    category: "People",
    aspect: "wide",
  },
  {
    id: "burrata-pizza",
    src: "/images/sig-woodfired-pizza.jpg",
    alt: "Wood-fired sourdough burrata pizza with blistered crust and fresh basil leaves",
    caption: "48-hour sourdough crust, blistered at 450°C.",
    category: "Food",
    aspect: "square",
  },
  {
    id: "small-plates-spread",
    src: "/images/gallery-small-plates.jpg",
    alt: "Whipped herb ricotta toast with hot honey and harissa cauliflower on stoneware",
    caption: "Whipped herb ricotta, hot honey, and crisp small plates.",
    category: "Food",
    aspect: "square",
  },
  {
    id: "craft-beverages",
    src: "/images/gallery-beverages.jpg",
    alt: "Blood orange rosemary spritz and crushed basil cucumber cooler on a dark stone bar",
    caption: "House-infused botanical spritzes and crushed basil coolers.",
    category: "Dining Tables",
    aspect: "square",
  },
  {
    id: "smash-burger",
    src: "/images/sig-smash-burger.jpg",
    alt: "Double-patty smash burger with aged cheddar on brioche and rosemary fries",
    caption: "The Brickhouse Double Smash with rosemary sea-salt fries.",
    category: "Food",
    aspect: "square",
  },
  {
    id: "skillet-dessert",
    src: "/images/gallery-dessert.jpg",
    alt: "Warm cast-iron skillet cookie or burnt Basque cheesecake with espresso caramel",
    caption: "Warm from the oven to end the night right.",
    category: "Food",
    aspect: "wide",
  },
];
