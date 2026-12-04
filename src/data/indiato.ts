export type ProductCategory =
  | "Samosa Range"
  | "Tikki & Kebab Range"
  | "Spring Rolls"
  | "Parantha Range"
  | "Naan"
  | "Cut Vegetables";

export interface ProductItem {
  sno: number;
  name: string;
  category: ProductCategory;
  netWeight: string;
  pcsPerPack: string;
  packWeight: string;
  secondaryPacking: string;
  packagingFor: string;
  packsPerCarton: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Samosa Range",
  "Tikki & Kebab Range",
  "Spring Rolls",
  "Parantha Range",
  "Naan",
  "Cut Vegetables",
];

export const PRODUCTS: ProductItem[] = [
  { sno: 1, name: "Punjabi Samosa (Yellow Filling) + 80g Chutney (40 + 40g)", category: "Samosa Range", netWeight: "70g", pcsPerPack: "8", packWeight: "640g", secondaryPacking: "Printed Mono Carton", packagingFor: "Retail", packsPerCarton: "12" },
  { sno: 2, name: "Punjabi Samosa (Yellow Filling) - Catering Pack", category: "Samosa Range", netWeight: "70g", pcsPerPack: "25", packWeight: "1.875 Kg", secondaryPacking: "Plain Mono Carton + Label", packagingFor: "Catering Pack", packsPerCarton: "8" },
  { sno: 3, name: "Punjabi Samosa (Yellow Filling) + 160g Chutney (40x2 + 40g x 2)", category: "Samosa Range", netWeight: "70g", pcsPerPack: "25", packWeight: "1.91 Kg", secondaryPacking: "Printed Mono Carton", packagingFor: "Retail", packsPerCarton: "8" },
  { sno: 5, name: "Chilli Noodles Samosa (Indo Chinese) + Sweet Chilli 30gms", category: "Samosa Range", netWeight: "25g", pcsPerPack: "16", packWeight: "430g", secondaryPacking: "Printed Mono Carton", packagingFor: "Retail", packsPerCarton: "12" },
  { sno: 6, name: "Chilli Paneer Samosa (Indo Chinese) + Sweet Chilli 30gms", category: "Samosa Range", netWeight: "25g", pcsPerPack: "20", packWeight: "530g", secondaryPacking: "Printed Mono Carton", packagingFor: "Retail", packsPerCarton: "12" },
  { sno: 7, name: "Hyderabadi Onion Patti Samosa + 80g Chutney", category: "Samosa Range", netWeight: "25g", pcsPerPack: "16", packWeight: "480g", secondaryPacking: "Printed Mono Carton", packagingFor: "Retail", packsPerCarton: "12" },
  { sno: 8, name: "Aloo Tikki with Chana Filling + 80g Chutney (40 + 40g)", category: "Tikki & Kebab Range", netWeight: "40g", pcsPerPack: "10", packWeight: "480g", secondaryPacking: "Printed Mono Carton", packagingFor: "Retail", packsPerCarton: "12" },
  { sno: 9, name: "Sabudana Tikki", category: "Tikki & Kebab Range", netWeight: "40g", pcsPerPack: "10", packWeight: "400g", secondaryPacking: "Printed Mono Carton", packagingFor: "Retail", packsPerCarton: "12" },
  { sno: 10, name: "Veg Spring Roll + Sweet Chilli 30gms", category: "Spring Rolls", netWeight: "30g", pcsPerPack: "16", packWeight: "350g", secondaryPacking: "Printed Mono Carton", packagingFor: "Retail", packsPerCarton: "12" },
  { sno: 11, name: "Aloo Pyaz Paratha", category: "Parantha Range", netWeight: "100g", pcsPerPack: "4", packWeight: "400g", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "20" },
  { sno: 12, name: "Aloo Pyaz Paratha (Value Pack)", category: "Parantha Range", netWeight: "100g", pcsPerPack: "Value Pack", packWeight: "Value Pack", secondaryPacking: "Printed Pouch", packagingFor: "Value Pack", packsPerCarton: "—" },
  { sno: 13, name: "Homestyle Paratha", category: "Parantha Range", netWeight: "80g", pcsPerPack: "6", packWeight: "480g", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "20" },
  { sno: 14, name: "Homestyle Paratha (Bulk)", category: "Parantha Range", netWeight: "80g", pcsPerPack: "16 (4pcs x 4)", packWeight: "1.28 Kg", secondaryPacking: "Printed Pouch", packagingFor: "Bulk", packsPerCarton: "8" },
  { sno: 15, name: "Mix Veg Paratha", category: "Parantha Range", netWeight: "100g", pcsPerPack: "4", packWeight: "400g", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "20" },
  { sno: 16, name: "Paneer Paratha", category: "Parantha Range", netWeight: "100g", pcsPerPack: "4", packWeight: "400g", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "20" },
  { sno: 17, name: "Aloo Pyaz / Mix Veg / Paneer Paratha Combo", category: "Parantha Range", netWeight: "100g", pcsPerPack: "12 (4 Pcs x 3)", packWeight: "1.2 Kg", secondaryPacking: "Printed Pouch", packagingFor: "Family Packs", packsPerCarton: "8" },
  { sno: 14, name: "Plain Naan", category: "Naan", netWeight: "80g", pcsPerPack: "4", packWeight: "320g", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "20" },
  { sno: 15, name: "Plain Naan (Family Pack)", category: "Naan", netWeight: "80g", pcsPerPack: "16 (4 Pcs x 4 Packs)", packWeight: "1.28 Kg", secondaryPacking: "Printed Pouch", packagingFor: "Family Packs", packsPerCarton: "8" },
  { sno: 16, name: "Garlic Naan", category: "Naan", netWeight: "80g", pcsPerPack: "4", packWeight: "320g", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "20" },
  { sno: 18, name: "Chilli & Coriander Naan", category: "Naan", netWeight: "80g", pcsPerPack: "4", packWeight: "320g", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "20" },
  { sno: 20, name: "Plain / Garlic / Chilli & Coriander Naan Combo", category: "Naan", netWeight: "80g", pcsPerPack: "12 (4 Pcs x 3 Packs)", packWeight: "960g", secondaryPacking: "Printed Pouch", packagingFor: "Family Packs", packsPerCarton: "10" },
  { sno: 21, name: "Bhindi / Okra (Cut Okra)", category: "Cut Vegetables", netWeight: "300gms", pcsPerPack: "NA", packWeight: "300gms", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "24" },
  { sno: 22, name: "Karela Round Rings", category: "Cut Vegetables", netWeight: "300gms", pcsPerPack: "NA", packWeight: "300gms", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "24" },
  { sno: 23, name: "Drumsticks (Cut)", category: "Cut Vegetables", netWeight: "300gms", pcsPerPack: "NA", packWeight: "300gms", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "24" },
  { sno: 24, name: "Lotus Stem", category: "Cut Vegetables", netWeight: "300gms", pcsPerPack: "NA", packWeight: "300gms", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "24" },
  { sno: 25, name: "Green Peas", category: "Cut Vegetables", netWeight: "300gms", pcsPerPack: "NA", packWeight: "300gms", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "24" },
  { sno: 26, name: "Tindora (Long Slice)", category: "Cut Vegetables", netWeight: "300gms", pcsPerPack: "NA", packWeight: "300gms", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "24" },
  { sno: 27, name: "Lilva", category: "Cut Vegetables", netWeight: "300gms", pcsPerPack: "NA", packWeight: "300gms", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "24" },
  { sno: 28, name: "Surati Papdi Lilva", category: "Cut Vegetables", netWeight: "300gms", pcsPerPack: "NA", packWeight: "300gms", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "24" },
  { sno: 29, name: "Val Papdi", category: "Cut Vegetables", netWeight: "300gms", pcsPerPack: "NA", packWeight: "300gms", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "24" },
  { sno: 30, name: "Green Jackfruit", category: "Cut Vegetables", netWeight: "300gms", pcsPerPack: "NA", packWeight: "300gms", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "24" },
  { sno: 31, name: "Palak Cubes", category: "Cut Vegetables", netWeight: "300gms", pcsPerPack: "NA", packWeight: "300gms", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "24" },
  { sno: 32, name: "Methi Cubes", category: "Cut Vegetables", netWeight: "300gms", pcsPerPack: "NA", packWeight: "300gms", secondaryPacking: "Printed Pouch", packagingFor: "Retail", packsPerCarton: "24" },
];

// The exact lines IndiEats lists on the Our Products page, in the order supplied.
export const OUR_PRODUCTS: ProductItem[] = [
  { sno: 1, name: "Punjabi Samosa (Yellow Filling) + 80g Chutney (40 + 40g)", category: "Samosa Range", netWeight: "70g", pcsPerPack: "8", packWeight: "640g", secondaryPacking: "Printed Mono Carton", packagingFor: "Retail", packsPerCarton: "12" },
  { sno: 2, name: "Punjabi Samosa (Yellow Filling) – Catering Pack", category: "Samosa Range", netWeight: "70g", pcsPerPack: "25", packWeight: "1.875 Kg", secondaryPacking: "Plain Mono Carton + Label", packagingFor: "Catering Pack", packsPerCarton: "8" },
  { sno: 3, name: "Punjabi Samosa (Yellow Filling) + 160g Chutney (40 × 2 + 40g × 2)", category: "Samosa Range", netWeight: "70g", pcsPerPack: "25", packWeight: "1.91 Kg", secondaryPacking: "Printed Mono Carton", packagingFor: "Retail", packsPerCarton: "6" },
  { sno: 5, name: "Chilli Noodles Samosa (Indo Chinese) + Sweet Chilli 30gms", category: "Samosa Range", netWeight: "25g", pcsPerPack: "16", packWeight: "430g", secondaryPacking: "Printed Mono Carton", packagingFor: "Retail", packsPerCarton: "12" },
  { sno: 6, name: "Chilli Paneer Samosa (Indo Chinese) + Sweet Chilli 30gms", category: "Samosa Range", netWeight: "25g", pcsPerPack: "20", packWeight: "530g", secondaryPacking: "Printed Mono Carton", packagingFor: "Retail", packsPerCarton: "12" },
  { sno: 7, name: "Hyderabadi Onion Patti Samosa + 80g Chutney", category: "Samosa Range", netWeight: "25g", pcsPerPack: "16", packWeight: "480g", secondaryPacking: "Printed Mono Carton", packagingFor: "Retail", packsPerCarton: "12" },
  { sno: 8, name: "Aloo Tikki with Chana Filling + 80g Chutney (40 + 40g)", category: "Tikki & Kebab Range", netWeight: "40g", pcsPerPack: "10", packWeight: "480g", secondaryPacking: "Printed Mono Carton", packagingFor: "Retail", packsPerCarton: "12" },
  { sno: 9, name: "Sabudana Tikki", category: "Tikki & Kebab Range", netWeight: "40g", pcsPerPack: "10", packWeight: "400g", secondaryPacking: "Printed Mono Carton", packagingFor: "Retail", packsPerCarton: "12" },
  { sno: 10, name: "Veg Spring Roll + Sweet Chilli 30gms", category: "Spring Rolls", netWeight: "30g", pcsPerPack: "16", packWeight: "350g", secondaryPacking: "Printed Mono Carton", packagingFor: "Retail", packsPerCarton: "12" },
];

// Only the ranges the listed lines actually belong to, in catalogue order.
export const OUR_PRODUCT_CATEGORIES: ProductCategory[] = PRODUCT_CATEGORIES.filter((category) =>
  OUR_PRODUCTS.some((item) => item.category === category),
);

export interface RecipeItem {
  id: string;
  title: string;
  productUsed: string;
  prepTime: string;
  servings: string;
  summary: string;
  ingredients: string[];
  steps: string[];
}

export const RECIPES: RecipeItem[] = [
  {
    id: "samosa-chaat",
    title: "Street-Style Punjabi Samosa Chaat",
    productUsed: "Punjabi Samosa (Yellow Filling) + 80g Chutney",
    prepTime: "12 mins",
    servings: "4 plates",
    summary: "Crisp golden samosas crushed warm and layered with spiced yogurt, our included mint-tamarind chutneys, and ruby pomegranate.",
    ingredients: ["4 IndiEats Punjabi Samosas", "Included 80g Mint & Tamarind Chutney", "1/2 cup whisked chilled yogurt", "Finely chopped red onion, sev, and pomegranate seeds"],
    steps: ["Air-fry or bake frozen samosas at 200°C for 10 minutes until flaky and golden.", "Lightly crush two samosas per plate and spoon over chilled yogurt.", "Drizzle generously with IndiEats green and tamarind chutneys, then top with onion, sev, and pomegranate."],
  },
  {
    id: "garlic-naan-flatbread",
    title: "Charred Garlic Naan Paneer Flatbread",
    productUsed: "Garlic Naan",
    prepTime: "10 mins",
    servings: "2 servings",
    summary: "Blistered IndiEats Garlic Naan brushed with ghee and topped with smoky spiced paneer, pickled red onions, and fresh cilantro.",
    ingredients: ["2 IndiEats Garlic Naans", "150g cubed pan-seared tikka paneer", "2 tbsp mint chutney", "Pickled red onion rings and fresh coriander"],
    steps: ["Warm Garlic Naan directly on a hot tawa or oven rack for 2–3 minutes until puffed.", "Spread a thin layer of mint chutney and scatter warm spiced paneer over each naan.", "Finish with pickled onions, fresh coriander, and a squeeze of lime."],
  },
  {
    id: "aloo-tikki-bowl",
    title: "Crispy Aloo Tikki Chole Bowl",
    productUsed: "Aloo Tikki with Chana Filling + 80g Chutney",
    prepTime: "15 mins",
    servings: "3 bowls",
    summary: "Golden chana-stuffed aloo tikkis nestled over warm spiced chickpeas with ginger juliennes and tangy chutney.",
    ingredients: ["6 IndiEats Aloo Tikkis with Chana Filling", "1.5 cups warm Punjabi chole", "Included IndiEats chutneys", "Fresh ginger juliennes and chaat masala"],
    steps: ["Pan-sear or air-fry Aloo Tikkis until deeply crisp on both sides.", "Ladle warm chole into shallow bowls and nestle two crispy tikkis on top.", "Finish with chutney, chaat masala, and fresh ginger."],
  },
  {
    id: "bhindi-paratha-thali",
    title: "15-Minute Kurkuri Bhindi & Homestyle Paratha",
    productUsed: "Bhindi (Cut Okra) & Homestyle Paratha",
    prepTime: "15 mins",
    servings: "2 plates",
    summary: "Zero-prep cut okra tossed with roasted cumin and amchur, served hot alongside flaky layered Homestyle Parathas.",
    ingredients: ["1 pack IndiEats Cut Okra (300g)", "4 IndiEats Homestyle Parathas", "1 tsp cumin seeds, turmeric, amchur, and red chilli", "2 tbsp mustard oil or ghee"],
    steps: ["Sauté frozen Cut Okra directly in hot oil with cumin seeds for 8 minutes until tender-crisp.", "Season with turmeric, chilli, salt, and amchur.", "Cook Homestyle Parathas on a hot skillet for 2 minutes per side until flaky and serve together."],
  },
];

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "iqf-freshness",
    title: "How Flash-Freezing Locks in the Crunch of Hand-Folded Samosas",
    date: "November 2026",
    readTime: "4 min read",
    category: "Craft & Quality",
    excerpt: "Why rapid IQF freezing preserves flaky pastry layers, vibrant green peas, and garden-fresh okra without a single preservative.",
  },
  {
    id: "catering-scale",
    title: "Planning a 200-Guest Event with IndiEats Catering Packs",
    date: "October 2026",
    readTime: "5 min read",
    category: "Foodservice",
    excerpt: "From 25-piece Punjabi Samosa catering cartons to bulk Homestyle Parathas, see how kitchens cut prep time in half.",
  },
  {
    id: "indo-chinese-fusion",
    title: "Inside Our Indo-Chinese Samosa Range: Chilli Noodles & Chilli Paneer",
    date: "September 2026",
    readTime: "3 min read",
    category: "Kitchen Stories",
    excerpt: "How classic street-style Hakka flavours met crisp pastry pockets—complete with a 30g sweet chilli dip in every carton.",
  },
  {
    id: "chutney-pairing",
    title: "The Chutney Pairing Guide: Mint, Sweet Chilli & Everything Between",
    date: "August 2026",
    readTime: "4 min read",
    category: "Kitchen Stories",
    excerpt: "A simple rule-book for matching our 40g and 80g chutney sachets to samosas, tikkis, and spring rolls so every bite lands right.",
  },
  {
    id: "air-fryer-crisp",
    title: "Air Fryer vs Deep Fryer: Getting the Same Crunch at Home",
    date: "July 2026",
    readTime: "5 min read",
    category: "Home Kitchen",
    excerpt: "Exact times and temperatures for cooking our 70g Punjabi Samosas and 30g Veg Spring Rolls straight from the freezer—no thawing.",
  },
  {
    id: "retail-shelf-planning",
    title: "How Retail Stores Plan a Frozen Aisle That Actually Sells",
    date: "June 2026",
    readTime: "6 min read",
    category: "Foodservice",
    excerpt: "Shelf-ready mono cartons, 12-piece retail packs, and clear weight labels: what our retail partners use to keep freezers stocked and moving.",
  },
];