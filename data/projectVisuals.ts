import { GalleryPhoto } from "@/types";

import { webflowAsset } from "./webflow";

export interface ProjectVisual {
  workImage: string;
  workImageNatural?: boolean;
  workImageCentered?: boolean;
  featuredImage?: string;
  caseStudyHero?: string;
  caseStudyGallery?: GalleryPhoto[];
  externalUrl?: string;
}

function normalizeProjectVisuals(projects: Record<string, ProjectVisual>) {
  return Object.fromEntries(
    Object.entries(projects).map(([slug, project]) => [
      slug,
      {
        ...project,
        workImage: webflowAsset(project.workImage),
        featuredImage: project.featuredImage
          ? webflowAsset(project.featuredImage)
          : undefined,
        caseStudyHero: project.caseStudyHero
          ? webflowAsset(project.caseStudyHero)
          : undefined,
        caseStudyGallery: project.caseStudyGallery?.map((photo) => ({
          ...photo,
          src: webflowAsset(photo.src),
        })),
      },
    ]),
  ) as Record<string, ProjectVisual>;
}

const rawProjectVisuals: Record<string, ProjectVisual> = {
  roblox: {
    workImage: "/webflow/65ed5ecefa620f55521abb6c_works1.png",
    featuredImage: "/webflow/679556d02052a0c35ad5a750_roblox-centered-nda.svg",
    caseStudyHero: "/webflow/659c0aa1bf5fc6fbb219148c_image-109.png",
    caseStudyGallery: [
      {
        src: "/webflow/65ecc11914e3e398a7152d5a_Frame%2033987.webp",
        alt: "Roblox summer collage one",
        caption: "L-R: Skydiving in Tahoe, a small portion of our intern class on the last day.",
        width: 1593,
        height: 552,
      },
      {
        src: "/webflow/65ecc11963d1d30d01553dd4_Frame%2033988.webp",
        alt: "Roblox summer collage two",
        caption: "L-R: Happy hour food, our welcome sign, and my roommates and I on our first day.",
        width: 1594,
        height: 569,
      },
      {
        src: "/webflow/65ecc118b779bee7cbfc8727_Frame%2033990.webp",
        alt: "Roblox summer collage three",
        caption: "L-R: Harry Potter World, my first half-marathon, and Fourth of July in Tahoe.",
        width: 1593,
        height: 569,
      },
      {
        src: "/webflow/65ecc118c7f9997fe46e5b1c_Frame%2033991.webp",
        alt: "Roblox summer collage four",
        caption: "L-R: My favorite late-night burrito place, views from the pier, and Highway 1.",
        width: 1594,
        height: 562,
      },
    ],
  },
  kpmg: {
    workImage: "/webflow/65ed5ecd4891515fa15245de_works2.png",
    featuredImage: "/webflow/65fe3e7940d2e564b5d96567_Frame%2033999.svg",
    caseStudyHero: "/assets/kpmg-hero.png",
    caseStudyGallery: [
      {
        src: "/webflow/65e532631e32529c073ce582_Frame%2033937.webp",
        alt: "KPMG end of term collage",
        caption: "L-R: End of term meal, views from the office, on-site presentation, cake!",
        width: 996,
        height: 259,
      },
    ],
  },
  accuweather: {
    workImage: "/webflow/65ed5ecafa620f55521aba84_works3.png",
    featuredImage: "/webflow/65fba5a6287b017d856cb84a_Frame%2033998.svg",
    caseStudyHero: "/webflow/65adcd22063e092862b278dd_image%20137.webp",
    caseStudyGallery: [
      {
        src: "/webflow/65bdb64168ba9d8bfcc5acc9_Frame%2033970.webp",
        alt: "AccuWeather internship photo collage",
        caption: "L-R: A team member and I at a WeWork, Design team meetup in Toronto, views and meal from our in-person intern day",
      },
    ],
    externalUrl:
      "https://play.google.com/store/apps/details?id=com.polestar.accuweather.production.android&pli=1",
  },
  cookies: {
    workImage: "/webflow/65ed5ece47c52fa772ff019e_works4.png",
    caseStudyHero: "/assets/ods-cookie-hero.webp",
  },
  tpc: {
    workImage: "/webflow/65ed5ecdc8c77c845c50f90f_works5.png",
    featuredImage: "/webflow/65fb753dc7bab0a2681a8bbf_Frame%2033995.svg",
    caseStudyHero: "/assets/kwpc-hero.png",
  },
  "community-fridge": {
    workImage: "/webflow/65ed5ecd6902fcfa6cec38af_works6.png",
    caseStudyHero: "/assets/kwcf-hero.webp",
  },
  builddirect: {
    workImage: "/webflow/65fe68a6f0f9c76243fc1f4c_Frame%2034001.svg",
    externalUrl: "https://drive.google.com/file/d/1fC4NgjsGNkyjpsUMiB8pkVTcn1PxT3IF/view",
  },
  "jump-math": {
    workImage: "/webflow/65fe6985522bb103d147776f_Frame%2034001.svg",
    caseStudyHero: "/assets/jump-hero.png",
  },
  "dr-pill": {
    workImage: "/webflow/65fe69c6f0f9c76243fd0660_Frame%2033842.svg",
    caseStudyHero: "/assets/pill-hero.webp",
  },
  leafup: {
    workImage: "/webflow/65fe6a3d2989eb1e1188c1e1_Frame%2033829.png",
    caseStudyHero: "/assets/leafup-hero.webp",
  },
  olt: {
    workImage: "/webflow/65fe6912a468bd6cc638a0f3_Frame%2033824.svg",
    caseStudyHero: "/assets/olt-hero.webp",
  },
  smartstop: {
    workImage: "/webflow/65fe6a68a19da42340039941_Frame%2033831.png",
    caseStudyHero: "/assets/smartstop-hero.webp",
  },
  howl: {
    workImage: "/webflow/65fe6dac61e9120bf532035c_Frame%2034002.png",
    caseStudyHero: "/assets/howl-hero.webp",
  },
  "mental-health": {
    workImage: "/webflow/65fe6e54a11db0de2dee6f9b_Frame%2034003.png",
    externalUrl: "https://drive.google.com/file/d/1SVWCsckZkJdeBikYsl2a1K0AKjXVSEA1/view",
  },
  "uber-accessibility": {
    workImage: "/webflow/65fe6cbf41e900427da86540_Frame%2034002.png",
    externalUrl:
      "https://www.figma.com/proto/UPxgLSoo0NLydpA3jY48p1/Kleiner-Perkins-Application---Vyomesh-Iyengar?page-id=0%3A1&type=design&node-id=2-2&viewport=-1326%2C-800%2C0.46&t=9WDVxsA3in0tOLGo-1&scaling=contain&starting-point-node-id=2%3A2&mode=design",
  },
  zynga: {
    workImage: "/webflow/679554c77bcf17132c135d08_wwf-small.svg",
    featuredImage: "/webflow/679554c6f4801b55ea33d6a4_wwf-centered-nda.svg",
    caseStudyHero: "/webflow/6793b8b242d23c59e44ccc32_unnamed.png",
    caseStudyGallery: [
      {
        src: "/webflow/6793c551c35e2c59ec3149ca_Group%20301.webp",
        alt: "Zynga Toronto office collage one",
        caption:
          "L-R: Posing in front of the Zynga sign in the Toronto office, the setup in front of the Harry Potter team",
        width: 1638,
        height: 1024,
      },
      {
        src: "/webflow/6793c54e0a92f309ddb52919_Group%20302.webp",
        alt: "Zynga Toronto office collage two",
        caption:
          "L-R: Winter social event with the Toronto office, celebrating Lunar New Year with sweet treats",
        width: 1638,
        height: 768,
      },
    ],
  },
  "deep-tech": {
    workImage: "/webflow/67955687890c398e496a9c0b_bdc-small.svg",
    featuredImage: "/webflow/679556b64180d0994af69ae1_bdc-centered-nda.svg",
    caseStudyHero: "/assets/bdc-hero.png",
    caseStudyGallery: [
      {
        src: "/webflow/6795af530964bad836764ddf_Frame%2034009.webp",
        alt: "BDC Montreal collage one",
        caption: "L-R: At the BDC office, having the best hot chocolate ever at Juliette et Chocolat, incredible cookies from Brookies",
        width: 1618,
        height: 382,
      },
      {
        src: "/webflow/6795af81693d7780c01750eb_Frame%2034006.webp",
        alt: "BDC Montreal collage two",
        caption: "L-R: Sunset view from the Oratory, views from a winter hike in Jacques Cartier National Park, Jean-Talon farmers market",
        width: 1614,
        height: 509,
      },
      {
        src: "/webflow/6795af7f6773a63174297b16_Frame%2034010-p-1600.webp",
        alt: "BDC Montreal collage three",
        caption: "L-R: Maple bread from Mollo, Tintin exhibition (!!), Quebec City day trip",
        width: 1600,
        height: 378,
      },
      {
        src: "/webflow/6795af8179f5325b87f84c9c_Frame%2034007.webp",
        alt: "BDC Montreal collage four",
        caption: "L-R: Views on the way to work, Bingham Falls, sights from my night run, Ben & Jerry's straight from the factory",
        width: 1618,
        height: 509,
      },
      {
        src: "/webflow/6795af81cb71ba04e7a92e61_Frame%2034008.webp",
        alt: "BDC Montreal collage five",
        caption: "L-R: Winter in the Eastern Townships, candlelight concert, Parc La Fontaine, breakfast from Cafe Santropol",
        width: 1618,
        height: 509,
      },
    ],
  },
  capstone: {
    workImage: "/webflow/6795c39479f5325b8701641a_Frame%2034011.png",
    externalUrl:
      "https://drive.google.com/file/d/1b5t_8fD-CScdDZBTuY1iedaZggDWwi1r/view?usp=drive_link",
  },
  "youth-nature-program": {
    workImage: "/assets/youth-nature-program-work-half.webp",
    externalUrl:
      "https://drive.google.com/file/d/10pgSV58t9zlwwkXu11Nob2hrQ-4zVBlW/view?usp=drive_link",
  },
  "embodied-ai": {
    workImage: "/assets/embodied-ai-work-half.webp",
    externalUrl: "https://cmu-embodied-ai.vercel.app/",
  },
  "policy-simulator": {
    workImage: "/assets/policysim-work-half.webp",
    externalUrl: "https://policy-simulator-phi.vercel.app/",
  },
};

export const projectVisuals = normalizeProjectVisuals(rawProjectVisuals);
