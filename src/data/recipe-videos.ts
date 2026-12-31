import heroVideoAsset from "@/assets/indieats-hero-motion.mp4";
import samosaPlatter from "@/assets/samosa-platter.jpg";
import plateNaan from "@/assets/plate-naan.jpg";
import heroFeast from "@/assets/hero-feast.jpg";
import breadsVeggies from "@/assets/breads-veggies.jpg";
import plateSamosa from "@/assets/plate-samosa.jpg";

export interface RecipeVideo {
  id: string;
  title: string;
  channel: string;
  category: string;
  videoLength: string;
  duration: string;
  servings: string;
  image: string;
  imageAlt: string;
  videoUrl: string;
}

export const RECIPE_VIDEOS: RecipeVideo[] = [
  {
    id: "samosa-chaat",
    title: "Street-Style Punjabi Samosa Chaat",
    channel: "IndiEats Kitchen",
    category: "Street Food",
    videoLength: "2:15",
    duration: "12 mins",
    servings: "4 plates",
    image: samosaPlatter,
    imageAlt: "Golden Punjabi samosas served with colourful chutneys",
    videoUrl: heroVideoAsset,
  },
  {
    id: "garlic-naan-flatbread",
    title: "Charred Garlic Naan Paneer Flatbread",
    channel: "IndiEats Kitchen",
    category: "Quick Bites",
    videoLength: "1:48",
    duration: "10 mins",
    servings: "2 servings",
    image: plateNaan,
    imageAlt: "Garlic naan prepared as a delicious paneer flatbread",
    videoUrl: heroVideoAsset,
  },
  {
    id: "aloo-tikki-bowl",
    title: "Crispy Aloo Tikki Chole Bowl",
    channel: "IndiEats Kitchen",
    category: "Comfort Bowl",
    videoLength: "2:34",
    duration: "15 mins",
    servings: "3 bowls",
    image: heroFeast,
    imageAlt: "A generous Indian feast with crispy snacks and chutneys",
    videoUrl: heroVideoAsset,
  },
  {
    id: "bhindi-paratha-thali",
    title: "Kurkuri Bhindi & Homestyle Paratha",
    channel: "IndiEats Kitchen",
    category: "Everyday Thali",
    videoLength: "2:05",
    duration: "15 mins",
    servings: "2 plates",
    image: breadsVeggies,
    imageAlt: "Homestyle Indian breads served with fresh cut vegetables",
    videoUrl: heroVideoAsset,
  },
  {
    id: "mini-samosa-platter",
    title: "Crispy Tea-Time Mini Samosa Platter",
    channel: "IndiEats Kitchen",
    category: "Party Snacks",
    videoLength: "1:52",
    duration: "8 mins",
    servings: "6 servings",
    image: plateSamosa,
    imageAlt: "Crisp golden samosas plated for tea-time snacks",
    videoUrl: heroVideoAsset,
  },
];
