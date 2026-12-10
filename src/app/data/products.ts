import type { Page } from "../components/AppRouter";
import essentialsLogo from "figma:asset/e2530e61b0403f0a0957650a58e4e57d6fd9fe60.png";
import enthusiastLogo from "figma:asset/dd573eb5648743eb97bf092cddaef2310c64d7ee.png";
import stitchArtist1Logo from "figma:asset/8dfa325adfc512fbf9acd7de9c42423ebeec3977.png";
import stitchArtist2Logo from "figma:asset/d04c45109caff356996e1e60c1f5807b8f03ff5c.png";
import stitchArtist3Logo from "figma:asset/f19f2c99ef4a991dc172b7ea93d5302026839be5.png";
import patchArtistLogo from "figma:asset/5066661b14f4f7942e51d54c8d41e1f6035d5c75.png";
import alphaTricksLogo from "figma:asset/da45e5dca1c0330bebcefb31596193eb723bfae6.png";
import densityRepairKitLogo from "figma:asset/72f6dbd45f052bd978cfbaa319250de0dca49486.png";
import thumbnailerLogo from "figma:asset/3e2bd6441f09c9822f1efef9985a5626943fa2a4.png";
import giftCardsLogo from "figma:asset/ca53e1eaee06d40eb7785cfbe9ff9aceb2f24d73.png";

export type ProductGroup = "editing" | "digitizing" | "specialty" | "free-gifts";

export const productGroups: { id: ProductGroup; label: string; intro: string }[] = [
  {
    id: "editing",
    label: "Editing & lettering",
    intro: "Open, edit, letter and organize the designs you already have.",
  },
  {
    id: "digitizing",
    label: "Digitizing",
    intro: "Create your own designs from scratch with StitchArtist.",
  },
  {
    id: "specialty",
    label: "Specialty tools",
    intro: "Small programs that do one job well.",
  },
  {
    id: "free-gifts",
    label: "Free & gifts",
    intro: "Try Embrilliance for free, or give it to a stitcher you love.",
  },
];

export interface Product {
  id: string;
  name: string;
  group: ProductGroup;
  blurb: string;
  /** null for products that can't go in the cart as-is (free download, gift card amounts). */
  price: number | null;
  priceLabel: string;
  image?: string;
  /** A detail page, where one exists. */
  page?: Page;
}

/** Names, descriptions and prices come from the original products page. */
export const products: Product[] = [
  {
    id: "essentials",
    name: "Essentials",
    group: "editing",
    blurb: "Perfect for beginners getting started with embroidery software. View, edit and organize your designs.",
    price: 149,
    priceLabel: "$149",
    image: essentialsLogo,
  },
  {
    id: "enthusiast",
    name: "Enthusiast",
    group: "editing",
    blurb: "Advanced features for serious hobbyists and professionals who want more control over their designs.",
    price: 179,
    priceLabel: "$179",
    image: enthusiastLogo,
  },
  {
    id: "alphatricks",
    name: "AlphaTricks",
    group: "editing",
    blurb: "Text and monogramming tools for beautiful lettering.",
    price: 99,
    priceLabel: "$99",
    image: alphaTricksLogo,
  },
  {
    id: "stitchartist-1",
    name: "StitchArtist Level 1",
    group: "digitizing",
    blurb: "Simple digitizing for hobby embroiderers. Draw with stitches.",
    price: 149,
    priceLabel: "$149",
    image: stitchArtist1Logo,
    page: "stitchartist-level-1",
  },
  {
    id: "stitchartist-2",
    name: "StitchArtist Level 2",
    group: "digitizing",
    blurb: "All Level 1 tools, plus satin, SVG import and 3D Foam for logos and production work.",
    price: 399,
    priceLabel: "$399",
    image: stitchArtist2Logo,
    page: "stitchartist-level-2",
  },
  {
    id: "stitchartist-3",
    name: "StitchArtist Level 3",
    group: "digitizing",
    blurb: "Levels 1 and 2, plus advanced tools and font publishing for commercial digitizers.",
    price: 599,
    priceLabel: "$599",
    image: stitchArtist3Logo,
    page: "stitchartist-level-3",
  },
  {
    id: "patchartist",
    name: "PatchArtist",
    group: "specialty",
    blurb: "Specialized software for creating patch and applique designs.",
    price: 79,
    priceLabel: "$79",
    image: patchArtistLogo,
  },
  {
    id: "density-repair",
    name: "Density Repair Kit",
    group: "specialty",
    blurb: "Fix problematic embroidery files with density issues.",
    price: 59,
    priceLabel: "$59",
    image: densityRepairKitLogo,
  },
  {
    id: "thumbnailer",
    name: "Thumbnailer",
    group: "specialty",
    blurb: "Generate preview images for your embroidery files.",
    price: 29,
    priceLabel: "$29",
    image: thumbnailerLogo,
  },
  {
    id: "express-mode",
    name: "Express Mode",
    group: "free-gifts",
    blurb: "Try Embrilliance at no cost and explore the world of digital embroidery.",
    price: null,
    priceLabel: "Free",
  },
  {
    id: "gift-cards",
    name: "Gift Cards",
    group: "free-gifts",
    blurb: "The perfect gift for the embroidery enthusiast in your life.",
    price: null,
    priceLabel: "$25–$500",
    image: giftCardsLogo,
  },
];

export interface AddOn {
  id: string;
  name: string;
  blurb: string;
  price: number;
  image: string;
}

/** Smaller titles suggested in the cart. */
export const addOns: AddOn[] = ["essentials", "alphatricks", "density-repair", "thumbnailer"].map((id) => {
  const p = products.find((x) => x.id === id)!;
  return { id: p.id, name: p.name, blurb: p.blurb, price: p.price!, image: p.image! };
});

export function formatPrice(amount: number) {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  });
}
