import { webflowAsset } from "./webflow";

const asset = webflowAsset;

export const homepageHero = {
  eyebrow: "HEY THERE, IT'S NICE TO MEET YOU! MY NAME IS",
  title: "Vyomesh Iyengar",
  description:
    "I am a technologist with the goal of building data-driven, accessible solutions that improve the quality of living for people around the world.",
};

export const homepageHighlights = {
  current: [
    "Looking for a Summer 2027 internship and a 2027-28 fellowship at the intersection of tech and policy.",
    "Doing a Masters of Science in Public Policy and Management with a focus on AI and Technology at Carnegie Mellon University.",
  ],
  previous: [
    "Graduated from Management Engineering at the University of Waterloo.",
    "Worked at Scale AI, BDC, Zynga, Roblox, KPMG, TribalScale, and the Ontario Digital Service.",
    "Designed products for The Pregnancy Center, Jump Math, and Kitchener Waterloo Community Fridge.",
  ],
};

export const homepageFeaturedProjects = [
  {
    slug: "zynga",
    href: "/work/zynga",
    imageSrc: asset("/webflow/679554c6f4801b55ea33d6a4_wwf-centered-nda.svg"),
    imageAlt: "Zynga featured project",
    title: "Diving into data-driven product management at Zynga",
    role: "Product Management Internship · Winter 2024",
    description:
      "Launching hypothesis-driven A/B tests within the platform, and ideating new features focused on user acquisition and growth.",
    tags: [
      "A/B testing",
      "Hypothesis driven experimentation",
      "Feature specification documents",
    ],
    cta: "READ ABOUT MY EXPERIENCE",
  },
  {
    slug: "roblox",
    href: "/work/roblox",
    imageSrc: asset("/webflow/679556d02052a0c35ad5a750_roblox-centered-nda.svg"),
    imageAlt: "Roblox featured project",
    title: "Exploring the future of user safety at Roblox",
    role: "Product Design Internship · Summer 2023",
    description:
      "Creating a data-driven experimental framework to discover safety opportunities in the platform and evaluating voice safety",
    tags: ["Competitive analysis", "Proof of concept", "Stakeholder management"],
    cta: "READ ABOUT MY EXPERIENCE",
  },
  {
    slug: "kpmg",
    href: "/work/kpmg",
    imageSrc: asset("/webflow/65fe3e7940d2e564b5d96567_Frame%2033999.svg"),
    imageAlt: "KPMG featured project",
    title: "Building internal tools for tax practitioners at KPMG",
    role: "Product Management Internship · Fall 2022",
    description:
      "Leading the redesign of the internal homepage, and working with stakeholders to scope out new projects for the team",
    tags: ["Cross-functional collaboration", "Product launch"],
    cta: "READ ABOUT MY EXPERIENCE",
  },
  {
    slug: "accuweather",
    href: "/work/accuweather",
    imageSrc: asset("/webflow/65fba5a6287b017d856cb84a_Frame%2033998.svg"),
    imageAlt: "AccuWeather featured project",
    title: "Designing the first weather app for Android Automotive OS",
    role: "Product Design Internship · Winter 2022",
    description:
      "Partnering with AccuWeather and Volvo to launch the first AAOS weather app in over 64,000 Polestar 2 vehicles",
    tags: ["Client collaboration", "Visual design", "Android Automotive OS"],
    cta: "READ THE CASE STUDY",
  },
  {
    slug: "tpc",
    href: "/work/tpc",
    imageSrc: asset("/webflow/65fb753dc7bab0a2681a8bbf_Frame%2033995.svg"),
    imageAlt: "KW Pregnancy Center featured project",
    title: "Creating a donation hub for the KW Pregnancy Center",
    role: "Non Profit Design Team · Summer 2021",
    description:
      "Creating an admin matching portal to facilitate a 200% increase in donation matches for new mothers",
    tags: ["Interaction design", "Engineering collaboration"],
    cta: "READ THE CASE STUDY",
  },
];

export const homepageAdventureCards = [
  {
    href: "/about",
    imageSrc: asset("/webflow/65fb302f4d5e70a664b541c9_Mask%20group%20(3).png"),
    hoverImageSrc: asset(
      "/webflow/65fb302f4aa572901ac9bd94_Mask%20group%20(4).png",
    ),
    imageAlt: "About page preview",
    description: "Learn more about me and what I want to work on next!",
    cta: "GO TO MY ABOUT PAGE",
  },
  {
    href: "/work",
    imageSrc: asset("/webflow/65fb2d90aabedc757fa9e098_Mask%20group%20(1).png"),
    hoverImageSrc: asset(
      "/webflow/65fb5fbcb964b71bb351432e_Mask%20group%20(5).png",
    ),
    imageAlt: "Work page preview",
    description: "Interested in more of the work I've done?",
    cta: "SEE ALL MY WORK",
  },
];

export const homepageArrowIcon = asset(
  "/webflow/659b6865269295065b3e357e_Frame-33790-1.png",
);
