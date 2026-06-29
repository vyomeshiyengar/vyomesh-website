import { GalleryPhoto } from "@/types";

import { webflowAsset } from "./webflow";

export interface ProjectVisual {
  workImage: string;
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
        src: "/webflow/65da60e68c280d989d8f8c9c_IMG_4698.jpg",
        alt: "Roblox Trust and Safety team",
        caption: "My incredible Trust and Safety team at Roblox!",
      },
      {
        src: "/webflow/65ecc11914e3e398a7152d5a_Frame%2033987.png",
        alt: "Roblox summer collage one",
        caption:
          "L-R: Skydiving in Tahoe, a small portion of our intern class on the last day.",
      },
      {
        src: "/webflow/65ecc11963d1d30d01553dd4_Frame%2033988.png",
        alt: "Roblox summer collage two",
        caption:
          "L-R: Happy hour food, our welcome sign, and my roommates and I on our first day.",
      },
      {
        src: "/webflow/65ecc118b779bee7cbfc8727_Frame%2033990.png",
        alt: "Roblox summer collage three",
        caption:
          "L-R: Harry Potter World, my first half-marathon, and Fourth of July in Tahoe.",
      },
      {
        src: "/webflow/65ecc118c7f9997fe46e5b1c_Frame%2033991.png",
        alt: "Roblox summer collage four",
        caption:
          "L-R: My favorite late-night burrito place, views from the pier, and Highway 1.",
      },
    ],
  },
  kpmg: {
    workImage: "/webflow/65ed5ecd4891515fa15245de_works2.png",
    featuredImage: "/webflow/65fe3e7940d2e564b5d96567_Frame%2033999.svg",
    caseStudyHero: "/webflow/65fe3e7940d2e564b5d96567_Frame%2033999.svg",
  },
  accuweather: {
    workImage: "/webflow/65ed5ecafa620f55521aba84_works3.png",
    featuredImage: "/webflow/65fba5a6287b017d856cb84a_Frame%2033998.svg",
    caseStudyHero: "/webflow/65adcd22063e092862b278dd_image%20137.png",
    caseStudyGallery: [
      {
        src: "/webflow/65adecc7c404c76595d96f83_aw-ia.png",
        alt: "AAOS information architecture",
        caption: "Information architecture for drive, parked, and error states.",
      },
      {
        src: "/webflow/65aded196f2c57641a8df7f6_aw-info.png",
        alt: "AAOS required information layout",
        caption: "Designing with the content model first made later template work easier.",
      },
      {
        src: "/webflow/65adf0425912b424138b9551_Frame%2033964.png",
        alt: "Competitive analysis for in-car weather experiences",
        caption: "A scan of how existing car systems display weather information.",
      },
      {
        src: "/webflow/65adf385be4d854a16b58a8a_navbarfinal-aw.png",
        alt: "Final navigation bar exploration",
        caption: "We landed on search plus a dynamic alert button in the navigation bar.",
      },
      {
        src: "/webflow/65adf6b3ca4e4a4adea35a13_Frame%2033967.png",
        alt: "Weather app iteration states",
        caption: "Visual exploration of alternative current-weather states and alert states.",
      },
      {
        src: "/webflow/65bdb3bff2a284760a13e742_landing.png",
        alt: "AccuWeather AAOS home screen",
        caption: "The final home screen separated critical information while keeping depth shallow.",
      },
      {
        src: "/webflow/65bdb41e9760d726322facf5_Daily.png",
        alt: "AccuWeather AAOS daily forecast screen",
        caption: "Daily and hourly views used hierarchy and color to keep the layout glanceable.",
      },
      {
        src: "/webflow/65bdb64168ba9d8bfcc5acc9_Frame%2033970.png",
        alt: "AccuWeather internship photo collage",
        caption: "Design team meetup, intern day, and some of the best meals from the term.",
      },
    ],
    externalUrl:
      "https://play.google.com/store/apps/details?id=com.polestar.accuweather.production.android&pli=1",
  },
  cookies: {
    workImage: "/webflow/65ed5ece47c52fa772ff019e_works4.png",
    caseStudyHero: "/webflow/65bef4cc492a8556d8d0529f_6129a0dd1d22d56f367e162a_cks-p1-1.png",
  },
  tpc: {
    workImage: "/webflow/65ed5ecdc8c77c845c50f90f_works5.png",
    featuredImage: "/webflow/65fb753dc7bab0a2681a8bbf_Frame%2033995.svg",
    caseStudyHero: "/webflow/65dc1ecaaad00145a3664718_v1tpc.png",
    caseStudyGallery: [
      {
        src: "/webflow/65e37c68ceae6d35155f59f2_tpc-1.png",
        alt: "Pregnancy Center screen one",
      },
      {
        src: "/webflow/65e37c66d436149bffbe406a_tpc-2.png",
        alt: "Pregnancy Center screen two",
      },
      {
        src: "/webflow/65e37c6440c1d7ac69b8f018_tpc-3.png",
        alt: "Pregnancy Center screen three",
      },
    ],
  },
  "community-fridge": {
    workImage: "/webflow/65ed5ecd6902fcfa6cec38af_works6.png",
    caseStudyHero: "/webflow/65e532631e32529c073ce582_Frame%2033937.png",
  },
  builddirect: {
    workImage: "/webflow/65fe68a6f0f9c76243fc1f4c_Frame%2034001.svg",
    externalUrl: "https://drive.google.com/file/d/1fC4NgjsGNkyjpsUMiB8pkVTcn1PxT3IF/view",
  },
  "jump-math": {
    workImage: "/webflow/65fe6985522bb103d147776f_Frame%2034001.svg",
  },
  "dr-pill": {
    workImage: "/webflow/65fe69c6f0f9c76243fd0660_Frame%2033842.svg",
  },
  leafup: {
    workImage: "/webflow/65fe6a3d2989eb1e1188c1e1_Frame%2033829.png",
  },
  olt: {
    workImage: "/webflow/65fe6912a468bd6cc638a0f3_Frame%2033824.svg",
    caseStudyHero: "/webflow/65ed718734196b9c90b5597f_olt-combo.png",
  },
  smartstop: {
    workImage: "/webflow/65fe6a68a19da42340039941_Frame%2033831.png",
  },
  howl: {
    workImage: "/webflow/65fe6dac61e9120bf532035c_Frame%2034002.png",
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
    caseStudyHero: "/webflow/679554c6f4801b55ea33d6a4_wwf-centered-nda.svg",
  },
  "deep-tech": {
    workImage: "/webflow/67955687890c398e496a9c0b_bdc-small.svg",
    caseStudyHero: "/webflow/67955687890c398e496a9c0b_bdc-small.svg",
  },
  capstone: {
    workImage: "/webflow/6795c39479f5325b8701641a_Frame%2034011.png",
    externalUrl:
      "https://drive.google.com/file/d/1b5t_8fD-CScdDZBTuY1iedaZggDWwi1r/view?usp=drive_link",
  },
};

export const projectVisuals = normalizeProjectVisuals(rawProjectVisuals);
