export type MenuCategory =
  | "Starters"
  | "Small Plates"
  | "Burgers & Sandwiches"
  | "Main Course"
  | "Pizza & Pasta"
  | "Desserts"
  | "Beverages";

export const MENU_CATEGORIES: MenuCategory[] = [
  "Starters",
  "Small Plates",
  "Burgers & Sandwiches",
  "Main Course",
  "Pizza & Pasta",
  "Desserts",
  "Beverages",
];

export type DietaryTag = "Veg" | "Non-Veg" | "Vegan";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  priceInr: number;
  dietary: DietaryTag;
  image?: string;
  isSignature?: boolean;
  isPopular?: boolean;
  spiceLevel?: "Mild" | "Medium" | "Bold";
}

export const MENU_ITEMS: MenuItem[] = [
  // STARTERS
  {
    id: "whipped-ricotta-sourdough",
    name: "Whipped Herb Ricotta & Hot Honey Toast",
    category: "Starters",
    description:
      "Charred country sourdough topped with airy house ricotta, toasted pistachio dukkah, and chilli-infused wild honey.",
    priceInr: 425,
    dietary: "Veg",
    image: "/images/gallery-small-plates.jpg",
    isPopular: true,
  },
  {
    id: "truffle-garlic-knots",
    name: "Wood-Fired Garlic & Basil Dough Knots",
    category: "Starters",
    description:
      "Blistered sourdough knots brushed with roasted garlic-basil butter and aged parmesan.",
    priceInr: 345,
    dietary: "Veg",
  },
  {
    id: "roasted-tomato-bisque",
    name: "Charred Plum Tomato & Basil Soup",
    category: "Starters",
    description:
      "Slow-roasted tomatoes blended with sweet basil oil, served with crisp gruyère sourdough soldiers.",
    priceInr: 365,
    dietary: "Veg",
  },
  {
    id: "pepper-garlic-prawns",
    name: "Cast-Iron Chilli Garlic Prawns",
    category: "Starters",
    description:
      "Wild tiger prawns seared in olive oil, crushed garlic, smoked paprika, and charred lemon.",
    priceInr: 625,
    dietary: "Non-Veg",
    spiceLevel: "Medium",
  },

  // SMALL PLATES
  {
    id: "crispy-spiced-cauliflower",
    name: "Harissa Crisp Cauliflower",
    category: "Small Plates",
    description:
      "Golden florets tossed in smoky harissa glaze, whipped tahini yogurt, pomegranate, and fresh mint.",
    priceInr: 445,
    dietary: "Veg",
    image: "/images/gallery-small-plates.jpg",
    isPopular: true,
    spiceLevel: "Medium",
  },
  {
    id: "burrata-peach-basil",
    name: "Creamy Burrata & Basil Oil",
    category: "Small Plates",
    description:
      "Fresh artisanal burrata with blistered heirloom tomatoes, cold-pressed basil oil, and flaky sea salt.",
    priceInr: 595,
    dietary: "Veg",
    image: "/images/hero-spread.jpg",
    isPopular: true,
  },
  {
    id: "peri-chicken-skewers",
    name: "Charred Herb Chicken Skewers",
    category: "Small Plates",
    description:
      "Brick-oven kissed chicken thighs marinated in oregano, garlic, and smoked chilli with herbed labneh.",
    priceInr: 525,
    dietary: "Non-Veg",
    spiceLevel: "Medium",
  },
  {
    id: "rosemary-parmesan-fries",
    name: "Crisp Rosemary & Aged Parm Fries",
    category: "Small Plates",
    description:
      "Hand-cut skin-on fries tossed with crispy rosemary needles, cracked pepper, and truffle aioli.",
    priceInr: 325,
    dietary: "Veg",
  },

  // BURGERS & SANDWICHES
  {
    id: "brickhouse-smash-burger",
    name: "The Brickhouse Double Smash Burger",
    category: "Burgers & Sandwiches",
    description:
      "Two lacy seared patties, aged sharp cheddar, caramelised shallots, house dill pickles, and herb aioli on toasted brioche with rosemary fries.",
    priceInr: 645,
    dietary: "Non-Veg",
    image: "/images/sig-smash-burger.jpg",
    isSignature: true,
    isPopular: true,
  },
  {
    id: "crispy-portobello-burger",
    name: "Crisp Portobello & Smoked Gouda Burger",
    category: "Burgers & Sandwiches",
    description:
      "Panko-crusted roasted mushroom patty, melted gouda, pickled jalapeño slaw, and basil mayo on warm brioche.",
    priceInr: 545,
    dietary: "Veg",
    image: "/images/sig-smash-burger.jpg",
  },
  {
    id: "hot-honey-chicken-sando",
    name: "Buttermilk Fried Chicken Sando",
    category: "Burgers & Sandwiches",
    description:
      "Crunchy spiced chicken thigh, fennel apple slaw, hot honey glaze, and bread-and-butter pickles on milk bun.",
    priceInr: 585,
    dietary: "Non-Veg",
    spiceLevel: "Bold",
  },
  {
    id: "pesto-focaccia-melt",
    name: "Grilled Pesto & Mozzarella Focaccia",
    category: "Burgers & Sandwiches",
    description:
      "House rosemary focaccia pressed with fresh basil pesto, slow-roasted peppers, and fior di latte.",
    priceInr: 495,
    dietary: "Veg",
  },

  // MAIN COURSE
  {
    id: "peri-herb-half-chicken",
    name: "Brick-Roasted Peri-Herb Chicken",
    category: "Main Course",
    description:
      "Wood-fired tender roast chicken glazed with bright chimichurri, blistered baby potatoes, and charred lemon.",
    priceInr: 795,
    dietary: "Non-Veg",
    image: "/images/sig-herb-chicken.jpg",
    isSignature: true,
    isPopular: true,
    spiceLevel: "Medium",
  },
  {
    id: "pan-seared-herb-salmon",
    name: "Pan-Seared Salmon & Herbed Crushed Potatoes",
    category: "Main Course",
    description:
      "Crispy-skin Norwegian salmon over warm olive-oil crushed potatoes, blistered greens, and caper butter.",
    priceInr: 1195,
    dietary: "Non-Veg",
  },
  {
    id: "charred-aubergine-barley",
    name: "Miso-Glazed Charred Aubergine & Herb Bowl",
    category: "Main Course",
    description:
      "Caramelised brick-oven eggplant over nutty toasted barley, roasted cherry tomatoes, and fresh herb salsa verde.",
    priceInr: 645,
    dietary: "Vegan",
  },
  {
    id: "herb-butter-steak-frites",
    name: "Chargrilled Tenderloin & Chimichurri Frites",
    category: "Main Course",
    description:
      "220g seared prime tenderloin finished with café de Paris herb butter, crispy rosemary fries, and rocket salad.",
    priceInr: 1295,
    dietary: "Non-Veg",
  },

  // PIZZA & PASTA
  {
    id: "blistered-burrata-basil-pizza",
    name: "Wood-Fired Burrata & Basil Pizza",
    category: "Pizza & Pasta",
    description:
      "48-hour fermented sourdough crust, crushed San Marzano tomatoes, torn creamy burrata, sweet basil, and cold-pressed olive oil.",
    priceInr: 695,
    dietary: "Veg",
    image: "/images/sig-woodfired-pizza.jpg",
    isSignature: true,
    isPopular: true,
  },
  {
    id: "smoked-tomato-basil-rigatoni",
    name: "Smoked Tomato & Basil Cream Rigatoni",
    category: "Pizza & Pasta",
    description:
      "Bronze-die rigatoni tossed in silky charred-tomato basil cream, topped with stracciatella and crispy shallots.",
    priceInr: 625,
    dietary: "Veg",
    image: "/images/sig-truffle-rigatoni.jpg",
    isSignature: true,
    isPopular: true,
  },
  {
    id: "hot-soppressata-pizza",
    name: "Spicy Pepperoni & Hot Honey Sourdough Pizza",
    category: "Pizza & Pasta",
    description:
      "Charred sourdough base, fior di latte, crisp cupped pepperoni, pickled chillies, and a wildflower hot honey drizzle.",
    priceInr: 765,
    dietary: "Non-Veg",
    image: "/images/sig-woodfired-pizza.jpg",
    spiceLevel: "Bold",
  },
  {
    id: "wild-mushroom-tagliatelle",
    name: "Roasted Wild Mushroom & Thyme Tagliatelle",
    category: "Pizza & Pasta",
    description:
      "Fresh egg ribbons folded with seared porcini and button mushrooms, garlic butter, and aged parmigiano.",
    priceInr: 655,
    dietary: "Veg",
  },

  // DESSERTS
  {
    id: "warm-skillet-cookie",
    name: "Warm Brown-Butter Skillet Cookie",
    category: "Desserts",
    description:
      "Gooey dark-chocolate chunk cookie baked to order in cast iron, topped with vanilla bean gelato and sea salt.",
    priceInr: 445,
    dietary: "Veg",
    image: "/images/gallery-dessert.jpg",
    isPopular: true,
  },
  {
    id: "burnt-basque-cheesecake",
    name: "Caramelised Basque Cheesecake",
    category: "Desserts",
    description:
      "Velvety baked vanilla cheesecake with a smoky caramelised top and warm espresso-salted caramel pour.",
    priceInr: 465,
    dietary: "Veg",
    image: "/images/gallery-dessert.jpg",
  },
  {
    id: "olive-oil-tiramisu",
    name: "House Espresso Tiramisu",
    category: "Desserts",
    description:
      "Mascarpone cream layered over espresso-soaked savoiardi and bitter single-origin cocoa.",
    priceInr: 425,
    dietary: "Veg",
  },

  // BEVERAGES
  {
    id: "blood-orange-rosemary-spritz",
    name: "Blood Orange & Rosemary Spritz",
    category: "Beverages",
    description:
      "Sparkling blood orange reduction, charred rosemary sprig, botanical bitters, and tonic over hand-cut ice.",
    priceInr: 325,
    dietary: "Vegan",
    image: "/images/gallery-beverages.jpg",
    isPopular: true,
  },
  {
    id: "basil-cucumber-cooler",
    name: "Crushed Basil & Cucumber Lime Cooler",
    category: "Beverages",
    description:
      "Fresh garden basil muddled with crisp cucumber, kaffir lime zest, and sparkling mineral water.",
    priceInr: 295,
    dietary: "Vegan",
    image: "/images/gallery-beverages.jpg",
  },
  {
    id: "cold-brew-ginger-tonic",
    name: "Espresso Ginger Tonic",
    category: "Beverages",
    description:
      "Double-shot single-origin espresso layered over chilled botanical tonic and candied ginger.",
    priceInr: 285,
    dietary: "Vegan",
  },
  {
    id: "spiced-berry-iced-tea",
    name: "Hibiscus & Roasted Peach Iced Tea",
    category: "Beverages",
    description:
      "Slow-steeped hibiscus tea shaken with grilled peach purée and fresh mint.",
    priceInr: 275,
    dietary: "Vegan",
  },
];

const POPULAR_HIGHLIGHT_IDS = [
  "whipped-ricotta-sourdough",
  "burrata-peach-basil",
  "warm-skillet-cookie",
  "blood-orange-rosemary-spritz",
];

export const SIGNATURE_DISHES = MENU_ITEMS.filter((item) => item.isSignature);
export const POPULAR_HIGHLIGHTS = POPULAR_HIGHLIGHT_IDS.map((id) =>
  MENU_ITEMS.find((item) => item.id === id)
).filter((item): item is MenuItem => Boolean(item));

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
