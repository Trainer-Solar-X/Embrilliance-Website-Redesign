import type { Page } from "../components/AppRouter";
import level1Image from "figma:asset/8dfa325adfc512fbf9acd7de9c42423ebeec3977.png";
import level2Image from "figma:asset/d04c45109caff356996e1e60c1f5807b8f03ff5c.png";
import level3Image from "figma:asset/f19f2c99ef4a991dc172b7ea93d5302026839be5.png";
import freestandingBackgroundImage from "figma:asset/e6801ac46e233e204940367e0a2e37cc6659968e.png";
import toolsPropertiesImage from "figma:asset/bdc9cb01a6c5990687e2a2eff3fb5f3eec56c9bd.png";
import crossStitchImage from "figma:asset/807d562c5a4a91f6052e8ec361464be7bdd34973.png";
import screenshotImage1 from "figma:asset/dff1ca97b54b72cc7f7fd716a374a458a6f22fb6.png";
import screenshotImage2 from "figma:asset/4bc3d1f8f8519dd9ae42ae8ae4c4e8f6c01591ed.png";
import screenshotImage3 from "figma:asset/e70dc71f9cffc44415b7c306af06fd27047bd638.png";

/** The level at which a feature first appears; every higher level includes it too. */
export type Level = 1 | 2 | 3;

export interface StitchArtistLevel {
  level: Level;
  name: string;
  audience: string;
  price: string;
  image: string;
  page: Page;
  summary: string;
  highlights: string[];
}

export const levels: StitchArtistLevel[] = [
  {
    level: 1,
    name: "StitchArtist Level 1",
    audience: "Beginner",
    price: "$149",
    image: level1Image,
    page: "stitchartist-level-1",
    summary:
      "Simple digitizing for hobby embroiderers who want to create stitches without going into debt or spending too much computer time.",
    highlights: [
      "Automated shape tools: stars, spirals, polygons",
      "Applique with fabric simulation",
      "Fill, satin, motif and cross stitch",
    ],
  },
  {
    level: 2,
    name: "StitchArtist Level 2",
    audience: "Intermediate",
    price: "$399",
    image: level2Image,
    page: "stitchartist-level-2",
    summary:
      "Everything in Level 1, plus the tools for sophisticated designs and logos. For production work and skills training.",
    highlights: [
      "World-first automatic 3D Foam underlay",
      "Import SVG and cutting files as objects",
      "Satin inclines, gradient and feathered fills",
    ],
  },
  {
    level: 3,
    name: "StitchArtist Level 3",
    audience: "Professional",
    price: "$599",
    image: level3Image,
    page: "stitchartist-level-3",
    summary:
      "Levels 1 and 2, plus advanced tools for people who love to create designs or digitize commercially.",
    highlights: [
      "Publish your own scalable fonts (BX)",
      "Path operations: Cut, AND, Union, Flatten",
      "Patch edge (faux overlock) and eyelets",
    ],
  },
];

export interface Feature {
  name: string;
  from: Level;
}

export const stitchTypes: Feature[] = [
  ["Line (no stitches)", 1],
  ["Manual", 1],
  ["Run (7 styles)", 1],
  ["Fill", 1],
  ["Satin Border", 1],
  ["Satin Column (auto-incline)", 1],
  ["Applique", 1],
  ["Stipple", 1],
  ["Motif Run", 1],
  ["Motif Fill", 1],
  ["Cross Stitch", 1],
  ["Freestanding Background", 1],
  ["Satin Column (inclines)", 2],
  ["Candlewicking, French Knot", 2],
  ["Contour (echo) 3 styles", 2],
  ["Satin Contour", 2],
  ["Satin Freestanding", 2],
  ["Satin 3D Foam Auto-Underlay", 2],
  ["Fringe", 2],
  ["3, 5 Pass Whip", 2],
  ["Curved Fill / Curved Motif Fill", 2],
  ["Gradient Fill (& curved mode)", 2],
  ["Feathered Fill (& curved mode)", 2],
  ["Fill Embossing", 2],
  ["Motif Run (gradient)", 2],
  ["Eyelets, Single and Run", 3],
  ["User-defined Motifs", 3],
  ["User-defined Embossing", 3],
  ["Carving Lines", 3],
  ["Break lines", 3],
  ["Patch Edge (Faux Overlock)", 3],
].map(([name, from]) => ({ name: name as string, from: from as Level }));

export const toolsAndMethods: Feature[] = [
  ["Points", 1],
  ["Freehand", 1],
  ["Magic Wand with live sensitivity control", 1],
  ["Spline / Bezier property", 1],
  ["Holes", 1],
  ["Control tie in/out on all objects", 1],
  ["Control underlay", 1],
  ["Applique fabric simulation", 1],
  ["Photo-in-applique", 1],
  ["Save cut files: SVG, Silhouette, ScanNCut", 1],
  ["Save design image", 1],
  ["Use TrueType as art", 1],
  ["Adjust Entry / Exit", 1],
  ["Auto Entry / Exit", 1],
  ["Auto sequencing", 1],
  ["Auto sequence by color", 1],
  ["Project Advisor", 1],
  ["Designer 1 Disk Utility", 1],
  ["Thread / Palette creator", 1],
  ["Multiple designs per page", 1],
  ["Inclines", 2],
  ["Bezier input", 2],
  ["Column inputs A/B, L/R", 2],
  ["Continuous visualizer", 2],
  ["Color Sort (native objects)", 3],
  ["Sequence Mode", 3],
  ["Quick Styles", 3],
  ["StyleSheets", 3],
  ["Magic Wand for line areas", 3],
  ["Auto-Outline Stitches", 3],
  ["Inflate / Deflate", 3],
  ["Reconstruct Outlines", 3],
  ["Path operations: Cut", 3],
  ["Path operations: AND", 3],
  ["Path operations: Union", 3],
  ["Path operations: Flatten", 3],
  ["Branching with subpaths", 3],
  ["Import .EMF / .WMF and some .ai files", 3],
  ["Export as vector: .svg, .studio, .fcm", 3],
  ["Delayed Generation", 3],
  ["Settable default point input", 3],
  ["Toggle Auto-Scroll", 3],
].map(([name, from]) => ({ name: name as string, from: from as Level }));

/* ------------------------------------------------------------------ */
/* Level detail pages                                                  */
/* ------------------------------------------------------------------ */


export interface StorySection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface Spotlight {
  title: string;
  image?: string;
  bullets: string[];
}

export interface LevelPageContent {
  level: Level;
  tagline: string;
  included: string[];
  screenshots: { src: string; alt: string; title: string }[];
  story: StorySection[];
  spotlights: Spotlight[];
  alsoIncluded?: { title: string; body: string }[];
  next?: { level: Level; paragraphs: string[] };
}

export const levelPages: Record<Level, LevelPageContent> = {
  1: {
    level: 1,
    tagline:
      "Simple digitizing software for hobby embroiderers. Draw with stitches, without spending too much time at the computer.",
    included: [
      "A robust set of stitch types and properties",
      "Automated shape drawing",
      "Applique treatments at the touch of a button",
      "Hundreds of editable vector shapes",
      "Mac and Windows versions",
    ],
    screenshots: [
      { src: screenshotImage1, alt: "StitchArtist Level 1 main interface with a design in progress", title: "Main interface" },
      { src: screenshotImage2, alt: "StitchArtist Level 1 showing applique design features", title: "Applique features" },
      { src: screenshotImage3, alt: "StitchArtist Level 1 design tools", title: "Design tools" },
    ],
    story: [
      {
        title: "What it's for",
        paragraphs: [
          "StitchArtist Level 1 is for hobby embroiderers to inexpensively “draw with stitches” and not spend too much time at the computer.",
          "Level 1 offers a robust set of stitch types and properties, but with some of the traditional “digitizing” complexity removed. It's a great starting point for design creators, or anyone wanting to add stitches to a project.",
          "Typical projects include redwork, quilting, stippling, applique, freestanding lace fills, basic cross-stitch, outlining, satin borders, filled shapes, and adding stitches to designs.",
        ],
      },
      {
        title: "How do I use it?",
        paragraphs: [
          "StitchArtist is a program to create machine embroidery designs from scratch. Draw your own, use the built-in shapes, or bring in a picture (such as a .jpg), then draw with stitches over the artwork, using it as a guide.",
          "You control the shapes and sizes and set the stitching properties; StitchArtist generates the actual stitches. Anyone familiar with a modern drawing tool will feel at home, and the easy “draw with points” spline tool makes shapes simple to learn.",
          "You can change your mind at any time: any shape can be given a new stitch type easily.",
        ],
      },
      {
        title: "Easier editing and creation",
        paragraphs: [
          "Creating designs often means editing shapes. StitchArtist makes that easy:",
        ],
        bullets: [
          "Stitch generation is instant and automatic.",
          "No mode changes for selecting, editing, coloring, moving, sizing, rotating or adjusting properties.",
          "Work in any display mode, such as 3D. You're never locked to one mode.",
          "Hundreds of editable vector shapes are included.",
          "Geometric shapes are easily created and altered with the automated shape tool.",
          "Perfect curves are 3 clicks away with the 3-point arc tool.",
          "If Bezier curves are new to you, the simulated spline (draw with points) system is easier to learn and teach.",
        ],
      },
      {
        title: "You can do this!",
        paragraphs: [
          "All you need is a simple project and a willingness to try. You'd be amazed how many embroiderers thought creating a design would be too hard, then discovered they can do it!",
          "It's one reason StitchArtist has the largest online community of any design creation or digitizing tool. People love to share ideas, projects and designs, and delight in what each other have made.",
          "Level 1 leaves out tools new embroiderers find overwhelming, like the alternating input (Level 2) that professional digitizers use but that takes a bit of experience.",
        ],
      },
    ],
    spotlights: [
      {
        title: "Freestanding background",
        image: freestandingBackgroundImage,
        bullets: [
          "Make lace designs",
          "Use under other objects for freestanding support",
          "Single-run style for even grids, for a quilted look on fringes and more",
        ],
      },
      {
        title: "Cross stitch",
        image: crossStitchImage,
        bullets: ["Open and closed paths supported", "Fixed grid, so adjacent objects can align"],
      },
      {
        title: "Tools and stitch properties",
        image: toolsPropertiesImage,
        bullets: [
          "Density controls for all stitch types",
          "Angle adjustments",
          "Stitch length",
          "Pull compensation",
          "Underlay options",
        ],
      },
    ],
    alsoIncluded: [
      { title: "100+ outlines", body: "Ready-to-use outlines for any stitch type, including applique." },
      { title: "150+ motifs", body: "Decorative elements for run and fill stitching." },
      { title: "50+ emboss patterns", body: "Dimensional embossed effects for your designs." },
      { title: "15+ fill patterns", body: "Decorative fills to dress up your embroidery." },
    ],
    next: {
      level: 2,
      paragraphs: [
        "The other levels are available as upgrades, and it costs no more to take the upgrade route than to buy a higher level as one item.",
        "The upgrade to Level 2 is one of our most popular products, because so many people discover they can make designs and want to do more!",
      ],
    },
  },

  2: {
    level: 2,
    tagline:
      "Everything in Level 1, plus the tools to create sophisticated designs and logos. For production work and skills training.",
    included: [
      "All Level 1 tools",
      "Satin stitches to their fullest extent",
      "Alternating input method",
      "SVG and cutting-file import",
      "Automatic 3D Foam column underlay",
      "Mac and Windows versions",
    ],
    screenshots: [],
    story: [
      {
        title: "What it's for",
        paragraphs: [
          "Level 2 includes all Level 1 tools and is designed for production and skills training, for those who want to create more sophisticated embroidery designs, such as logos, with a more complete set of digitizing tools.",
          "It lets you learn a wide cross-section of embroidery stitch types and properties, with enough freedom to create virtually any design. If you want to use satin stitches to their fullest extent, you'll want Level 2.",
        ],
      },
      {
        title: "Professional methods",
        paragraphs: [
          "Level 2 adds the alternating input method used by commercial digitizers. It gives precise control over stitch direction and density, essential for high-quality logo work.",
          "Bring in vector artwork from graphic designers: Level 2 imports .SVG files and some cutting-file formats (.FCM and .studio) for use as objects.",
        ],
      },
      {
        title: "3D Foam in one setting",
        paragraphs: [
          "Included is our world-first automatic 3D Foam column underlay. It converts any suitable satin-stitch elements into 3D Foam embroidery with a single, simple setting, opening up raised effects on caps and garments.",
        ],
      },
    ],
    spotlights: [
      {
        title: "Vector import",
        bullets: [
          "Import .SVG vector art as objects",
          "Bring in .FCM and .studio cutting files",
          "Work directly from a designer's artwork",
        ],
      },
      {
        title: "Satin, fully unlocked",
        bullets: [
          "Satin columns with inclines",
          "Satin contour and satin freestanding",
          "Column inputs A/B and L/R",
        ],
      },
      {
        title: "New fills and stitches",
        bullets: [
          "Gradient and feathered fills, with curved modes",
          "Fill embossing",
          "Candlewicking, French knots, fringe and whip",
        ],
      },
    ],
    next: {
      level: 3,
      paragraphs: [
        "When you're ready for font publishing and the most advanced digitizing tools, Level 3 includes everything in Level 2 plus Styles, path operations, vector export and advanced lettering.",
      ],
    },
  },

  3: {
    level: 3,
    tagline:
      "For people who love to create designs, and for digitizers working commercially in machine embroidery. Everything in Levels 1 and 2, and then some.",
    included: [
      "All Level 1 and 2 tools",
      "Styles, QuickStyles and StyleSheets",
      "Path operations: Cut, AND, Union, Flatten",
      "Advanced lettering and name-drop templates",
      "Font publishing in the BX format",
      "Mac and Windows versions",
    ],
    screenshots: [],
    story: [
      {
        title: "What it's for",
        paragraphs: [
          "Level 3 includes Level 1 and Level 2 tools. We crafted it for those who either love to create designs or are digitizers working commercially in the machine embroidery field.",
          "It adds advanced items such as Styles, QuickStyles, an Eyelet tool, Carving lines, and graphical operators such as Cut, AND, Union, Flatten, Inflate/Deflate, Reconstruct and Break.",
        ],
      },
      {
        title: "Expand what StitchArtist can do",
        paragraphs: [
          "Along with new stitch types such as our faux-overlock patch-making Edge tool, Level 3 lets you expand the product's content by publishing your own Motifs and Embossed effects.",
          "The properties for each stitch type are fully revealed, and vector operations, including export, are added. Draw .svg and cutting-machine designs directly, and branch all object types, including sub-branches that don't need to touch.",
          "There's even a tool to automatically outline existing design stitches, for easy borders on existing stitch-file elements.",
        ],
      },
      {
        title: "Lettering and fonts",
        paragraphs: [
          "Advanced lettering tools make it easy to create custom envelopes, baselines of any shape, and templates that automate name-drops.",
          "For digitizers who create custom fonts for clients, or who want to publish fonts for fellow StitchArtist users, Level 3 includes object-based, scalable font publishing in our world-renowned BX installer format, complete with built-in rights management, at no additional cost.",
        ],
      },
    ],
    spotlights: [
      {
        title: "Font publishing",
        bullets: [
          "Object-based, scalable fonts",
          "Publish with the BX installer format",
          "Rights management built in",
        ],
      },
      {
        title: "Advanced lettering",
        bullets: [
          "Custom envelopes",
          "Baselines of any shape",
          "Templates that automate name-drops",
        ],
      },
      {
        title: "Vector power tools",
        bullets: [
          "Cut, AND, Union, Flatten, Inflate/Deflate",
          "Export .svg, .studio and .fcm",
          "Auto-outline existing stitches",
        ],
      },
    ],
  },
};
