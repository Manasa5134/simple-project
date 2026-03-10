import plastic1 from "../images/plastic_1.jpg";
import plastic2 from "../images/plastic_2.jpg";
import plastic3 from "../images/plastic_3.jpg";

import paper1 from "../images/paper_1.jpg";
import paper2 from "../images/paper_2.jpg";
import paper3 from "../images/paper_3.jpg";

import glass1 from "../images/glass_1.jpg";
import glass2 from "../images/glass_2.jpg";
import glass3 from "../images/glass_3.jpg";

import ewaste1 from "../images/ewaste_1.jpg";
import ewaste2 from "../images/ewaste_2.jpg";
import ewaste3 from "../images/ewaste_3.jpg";

import hospital1 from "../images/hospital_1.jpg";
import hospital2 from "../images/hospital_2.jpg";
import hospital3 from "../images/hospital_3.jpeg";

import metal1 from "../images/metal_1.jpg";
import metal2 from "../images/metal_2.jpg";
import metal3 from "../images/metal_3.jpg";

import organic1 from "../images/organic_1.jpg";
import organic2 from "../images/organic_2.jpg";
import organic3 from "../images/organic_3.jpg";

import inorganic1 from "../images/inorganic_1.jpg";
import inorganic2 from "../images/inorganic_2.jpg";
import inorganic3 from "../images/inorganic_3.jpg";

const WasteData = {
  Plastic: {
    title: "Plastic Waste",
    description:
      "Plastic waste is non-biodegradable but can be recycled into eco-bricks, filament, tiles, furniture, and reusable products.",
    ideas: [
      "Plastic Eco-bricks",
      "3D printer filament from PET bottles",
      "Plastic pavement tiles",
      "Reusable household containers"
    ],
    images: [plastic1, plastic2, plastic3],
    news: [
      { title: "City builds roads using plastic waste", url: "#" },
      { title: "Startup converts PET into eco-friendly filament", url: "#" }
    ]
  },

  Paper: {
    title: "Paper Waste",
    description:
      "Paper waste can be reused for handmade crafts, recycled paper, molded packaging, notepads, and biodegradable products.",
    ideas: [
      "Handmade recycled paper",
      "Paper bags",
      "Molded paper packaging",
      "Seed-embedded paper"
    ],
    images: [paper1, paper2, paper3],
    news: [
      { title: "Schools promote recycled paper notebooks", url: "#" },
      { title: "Paper waste converted into biodegradable seed sheets", url: "#" }
    ]
  },

  Glass: {
    title: "Glass Waste",
    description:
      "Glass is 100% recyclable. It can be transformed into decor items, tiles, beads, bottles, and landscaping material.",
    ideas: ["Glass bottles decor", "Glass beads", "Glass tiles", "Recycled jars"],
    images: [glass1, glass2, glass3],
    news: [
      { title: "Artists use waste glass for decor products", url: "#" },
      { title: "Recycled glass used in modern construction", url: "#" }
    ]
  },

  "E-Waste": {
    title: "Electronic Waste",
    description:
      "E-waste includes electronics that can be refurbished, repurposed, or recycled for metals, plastics, and rare minerals.",
    ideas: [
      "Refurbished computers",
      "Circuit board art",
      "E-waste jewelry",
      "Extracting reusable metals"
    ],
    images: [ewaste1, ewaste2, ewaste3],
    news: [
      { title: "E-waste recycling center launched in city", url: "#" },
      { title: "Startup turns old PCs into refurbished kits", url: "#" }
    ]
  },

  Hospital: {
    title: "Hospital Waste",
    description:
      "Hospital waste includes gloves, syringes, and other disposables. Proper sterilization and segregation are critical.",
    ideas: [
      "Sterilized plastic recycling",
      "Reusing glass medicine bottles",
      "Safe disposal containers"
    ],
    images: [hospital1, hospital2, hospital3],
    news: [
      { title: "Hospitals adopt advanced segregation practices", url: "#" },
      { title: "Medical plastic waste recycling improves nationwide", url: "#" }
    ]
  },

  Metal: {
    title: "Metal Waste",
    description:
      "Metal waste like aluminum, copper, iron, and steel can be recycled repeatedly and used in tools, parts, and decor.",
    ideas: [
      "Metal sculptures",
      "Recycled metal furniture",
      "Refined aluminum sheets"
    ],
    images: [metal1, metal2, metal3],
    news: [
      { title: "Scrap metal reused for industrial parts", url: "#" },
      { title: "Artists create stunning metal art from waste", url: "#" }
    ]
  },

  Organic: {
    title: "Organic Waste",
    description:
      "Organic waste consists of food scraps, plants, and biodegradable items. It can be composted into nutrient-rich soil.",
    ideas: [
      "Garden compost",
      "Organic fertilizer",
      "Bio-gas production",
      "Vermicompost"
    ],
    images: [organic1, organic2, organic3],
    news: [
      { title: "City launches community compost program", url: "#" },
      { title: "Organic waste used to generate biogas energy", url: "#" }
    ]
  },

  Inorganic: {
    title: "Inorganic Waste",
    description:
      "Inorganic waste includes plastics, metals, chemicals, and synthetic materials that do not decompose easily.",
    ideas: [
      "Recycled plastic blocks",
      "Repurposed metal crafts",
      "Durable construction materials"
    ],
    images: [inorganic1, inorganic2, inorganic3],
    news: [
      { title: "Research shows improved inorganic recycling", url: "#" },
      { title: "Builders use recycled inorganic waste for eco-bricks", url: "#" }
    ]
  }
};

export default WasteData;
