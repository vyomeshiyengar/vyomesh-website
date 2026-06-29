import { GalleryPhoto } from "@/types";

import { webflowAsset } from "./webflow";

const asset = webflowAsset;

export const siteAssets = {
  logo: asset("/webflow/65fb74b97ccccdf9555cc31f_Frame%2033994.svg"),
  heroIllustration: asset("/webflow/6635b1f52bb6e0a5dec0ea6f_hero.svg"),
  footerPortrait: asset("/webflow/65ed342da756275eb6afb2b5_IMG_0410.PNG"),
  linkedInIcon: asset(
    "/webflow/65dfc56d4809d7a6eca2e019_LinkedIn_icon_circle.svg.png",
  ),
  mailIcon: asset("/webflow/65ed3743ce96860741f05b5f_mail.png"),
  resume: asset(
    "/webflow/678c81c05ec190519e653bdf_VyomeshIyengarWebsite2025.pdf",
  ),
  aboutPortrait: asset(
    "/webflow/65dc24118748b962f8f818a4_9D520082-FF36-4BA0-9566-C1AB6EE54DBF.JPG",
  ),
};

export const homeAdventureCards = [
  {
    title: "Learn more about me and what I want to work on next.",
    href: "/about",
    cta: "Go to my about page",
    imageSrc: "/webflow/6795af530964bad836764ddf_Frame%2034009.png",
  },
  {
    title: "Interested in more of the work I've done?",
    href: "/work",
    cta: "See all my work",
    imageSrc: "/webflow/6795af81693d7780c01750eb_Frame%2034006.png",
  },
].map((card) => ({ ...card, imageSrc: asset(card.imageSrc) }));

export const aboutSideQuests = [
  {
    title: "EngPlay Presents: The Asscrack Bandit Returns",
    imageSrc:
      "/webflow/65ed4c8e4defce80eb2f9e7a_28606b5b-a688-4664-b77a-a3c35ccef539%201.png",
    description:
      'My roommate and I directed a play based on the sitcom "Community" by Dan Harmon. Yes, I do have a video. Yes, the toilet humor played well to a university audience.',
  },
  {
    title: "TILE 2.0",
    imageSrc:
      "/webflow/65ed4d477f57a313b756dfcf_343731312_1521693815329520_7924638794086494857_n%201.png",
    description:
      "We organized an in-person designathon with attendees from five schools across Ontario in partnership with the UW/UX team.",
  },
  {
    title: "Tech for Social Good",
    imageSrc: "/webflow/65ed4e9e59ef35193f5ca9c2_IMG_8879%201.png",
    description:
      "I completed 8 terms on a social-good tech team, including 2 as Co-President, focusing on team processes and community events.",
  },
  {
    title: "Photography",
    imageSrc: "/webflow/65fe750dd378c3f2c5036b01_IMG_1984.svg",
    description:
      "I've been known to stop mid-walk to take a random photo and recently upgraded to a mini video camera to embarrass my friends and family even more.",
  },
].map((quest) => ({ ...quest, imageSrc: asset(quest.imageSrc) }));

export const aboutGallery: GalleryPhoto[] = [
  {
    src: "/webflow/65fe6fed41e900427daac00d_B421781C-60ED-4269-88B4-53A0C7A390D4.jpg",
    alt: "Street scene captured by Vyomesh Iyengar",
  },
  {
    src: "/webflow/65fe6ff8657ce4a7d719f7b8_A2E7CE08-1C79-454D-98A8-3AECBE72ADB5.jpg",
    alt: "Travel photograph by Vyomesh Iyengar",
  },
  {
    src: "/webflow/65fe6ff7657ce4a7d719f74a_2DA2640E-ACCD-4200-A749-DEB9D27E3F13.jpg",
    alt: "Architecture photograph by Vyomesh Iyengar",
  },
  {
    src: "/webflow/65fe6ff690b46b4370c4c1e9_9919083A-6EFF-457F-9B01-E29218A59C6C.jpg",
    alt: "Nighttime city photograph by Vyomesh Iyengar",
  },
  {
    src: "/webflow/65fe6ff946fc9443c504130b_6FC6D667-8DEB-421B-97D9-5863AF741D6F.jpg",
    alt: "Landscape photograph by Vyomesh Iyengar",
  },
  {
    src: "/webflow/65fe6ffaf0517f7d1d79aac6_E4A675A5-0906-4144-9BE1-8021EAB4F525.jpg",
    alt: "Snapshot from Vyomesh Iyengar's photo collection",
  },
  {
    src: "/webflow/65fe6fecce9ca62b68e13be8_FB49F440-570B-49A8-A149-A139FF88AF1B.jpg",
    alt: "Travel portrait by Vyomesh Iyengar",
  },
  {
    src: "/webflow/65fe6fec41e900427daabf2a_D68FD967-F1E7-40C4-9F9F-74B4BFEB029C.jpg",
    alt: "Street photograph by Vyomesh Iyengar",
  },
  {
    src: "/webflow/65fe6fec0e724373091632cf_4F604B41-2F04-4FB9-8DFB-E16AB7CC7880.jpg",
    alt: "Architectural detail by Vyomesh Iyengar",
  },
  {
    src: "/webflow/65fe6ff0f0f9c7624301df15_1A18970C-B30A-4B34-A0CB-9F0569E44FFE.jpg",
    alt: "Landscape detail by Vyomesh Iyengar",
  },
  {
    src: "/webflow/65fe6fec8dbc1714a76e1d75_5A1AF22F-A1FE-4361-9344-0D2FE55D9549.jpg",
    alt: "Urban photograph by Vyomesh Iyengar",
  },
  {
    src: "/webflow/65fe6febd378c3f2c5ff08ff_95116532-87C6-4115-B97B-6B8FA1A5E30A.jpg",
    alt: "Travel photograph by Vyomesh Iyengar",
  },
  {
    src: "/webflow/65fe6ffc61e9120bf533c09d_8B5D71E8-1550-4144-950F-B95E85D9FF8B.jpg",
    alt: "Photo from Vyomesh Iyengar's gallery",
  },
  {
    src: "/webflow/65fe6ffaa8be02b90580a4e2_D008B014-F174-456F-9D15-13749C43939B.jpg",
    alt: "Candid photograph by Vyomesh Iyengar",
  },
  {
    src: "/webflow/65fe6fedf0f9c7624301dd8a_384CC1B0-69C3-4C65-8A3F-C2C187237290.jpg",
    alt: "Landscape image by Vyomesh Iyengar",
  },
  {
    src: "/webflow/65fe6fedf0517f7d1d79a165_01989519-073D-49AF-9839-5DF8E6CAFF01.jpg",
    alt: "Photo collection image by Vyomesh Iyengar",
  },
].map((photo) => ({ ...photo, src: asset(photo.src) }));
