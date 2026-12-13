import { GalleryPhoto } from "@/types";

import { webflowAsset } from "./webflow";

const asset = webflowAsset;

export const siteAssets = {
  logo: asset("/webflow/65fb74b97ccccdf9555cc31f_Frame%2033994.svg"),
  heroIllustration: asset("/webflow/6635b1f52bb6e0a5dec0ea6f_hero.svg"),
  landingPortrait: asset("/webflow/IMG_0190.JPG"),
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
      'My roommate and I directed a play! Titled "EngPlay Presents: The Asscrack Bandit Returns", it was based off of the sitcom Community by Dan Harmon. Yes I do have a video, and yes the toilet humor went over great with the audience of primarily university students.',
  },
  {
    title: "TILE 2.0",
    imageSrc:
      "/webflow/65ed4d477f57a313b756dfcf_343731312_1521693815329520_7924638794086494857_n%201.png",
    description:
      "We put together a designathon! In a full circle moment, we worked with the team at UW/UX to put organize 'TILE 2.0' an in-person designathon with attendees from across 5 schools in Ontario.",
  },
  {
    title: "Tech for Social Good",
    imageSrc: "/webflow/65ed4e9e59ef35193f5ca9c2_IMG_8879%201.png",
    description:
      "Building tech for social good! I recently completed 8 terms on the team, with my last two terms as Co-President. I focused on developing processes on the craft side of the team, and organizing events on the community side.",
  },
  {
    title: "Mamdani for Mayor",
    imageSrc: "/assets/mamdani.jpg",
    description:
      "I went canvassing for the Mamdani for Mayor campaign in NYC during the Fall of 2025! Across three months I knocked on the doors of hundreds of New Yorkers, discussing policy agendas, their concerns, and how they could get involved with their communities. Participating in a grassroots movement (even in a small way) was an incredible opportunity, and I loved every minute of it.",
  },
].map((quest) => ({ ...quest, imageSrc: asset(quest.imageSrc) }));

export const aboutGallery: GalleryPhoto[] = [
  {
    src: "/webflow/65fe6fed41e900427daac00d_B421781C-60ED-4269-88B4-53A0C7A390D4.jpg",
    alt: "Waikiki Beach, Hawaii",
    caption: "Waikiki Beach, Hawaii",
  },
  {
    src: "/webflow/65fe6ff8657ce4a7d719f7b8_A2E7CE08-1C79-454D-98A8-3AECBE72ADB5.jpg",
    alt: "Jellyfishes at the Biodome",
    caption: "Jellyfishes at the Biodome!",
  },
  {
    src: "/webflow/65fe6ff7657ce4a7d719f74a_2DA2640E-ACCD-4200-A749-DEB9D27E3F13.jpg",
    alt: "Rainbow on the beach",
    caption: "Rainbow on the beach",
  },
  {
    src: "/webflow/65fe6ff690b46b4370c4c1e9_9919083A-6EFF-457F-9B01-E29218A59C6C.jpg",
    alt: "Views from the airplane",
    caption: "Views from the airplane",
  },
  {
    src: "/webflow/65fe6ff946fc9443c504130b_6FC6D667-8DEB-421B-97D9-5863AF741D6F.jpg",
    alt: "Waipoo Falls",
    caption: "Waipoo Falls",
  },
  {
    src: "/webflow/65fe6ffaf0517f7d1d79aac6_E4A675A5-0906-4144-9BE1-8021EAB4F525.jpg",
    alt: "Algonquin Park",
    caption: "Algonquin Park",
  },
  {
    src: "/webflow/IMG_9194.jpeg",
    alt: "Pier 94, New York",
    caption: "Pier 94, New York",
  },
  {
    src: "/webflow/IMG_1444.jpeg",
    alt: "Burrano, Italy",
    caption: "Burrano, Italy",
  },
  {
    src: "/webflow/65fe6ff390b46b4370c4bfec_1D73A7EA-932A-4F6C-BEC3-D6F831925895.jpg",
    alt: "Chicago",
    caption: "Chicago",
  },
  {
    src: "/webflow/65fe6ff9f0517f7d1d79aa9c_2CBE1EFE-81A2-4151-8D36-9DE04D3B0FD2.jpg",
    alt: "Whistler, BC",
    caption: "Whistler, BC",
  },
  {
    src: "/webflow/65fe6ffa41e900427daacb4e_9A9D4EEB-79B4-43AB-97F5-963E6703B0AA.jpg",
    alt: "Dubai",
    caption: "Dubai",
  },
  {
    src: "/webflow/65fe6ff5a11db0de2defad6c_B09BB4A1-ABF6-4222-B968-4C81DDDFB518.jpg",
    alt: "Carnegie Hall",
    caption: "Carnegie Hall",
  },
  {
    src: "/webflow/65fe7001ce9ca62b68e14aee_C3879928-C740-4FD8-A1F6-F9C231355920.jpg",
    alt: "Niagara Falls",
    caption: "Niagara Falls",
  },
  {
    src: "/webflow/65fe6ffd1ad009d27afe289b_EECB16F2-6666-4795-926B-C2FBCA301894.jpg",
    alt: "Puttaparthi",
    caption: "Puttaparthi",
  },
  {
    src: "/webflow/IMG_9571.jpeg",
    alt: "Duomo di Milano, Italy",
    caption: "Duomo di Milano, Italy",
  },
  {
    src: "/webflow/65fe6ffca8be02b90580a5ba_6544C792-A26E-4537-9A5E-7AF151EEADA6.jpg",
    alt: "San Francisco",
    caption: "San Francisco",
  },
  {
    src: "/webflow/IMG_6652.jpeg",
    alt: "Zermatt, Switzerland",
    caption: "Zermatt, Switzerland",
  },
  {
    src: "/webflow/IMG_0289.jpeg",
    alt: "Lake Como, Italy",
    caption: "Lake Como, Italy",
  },
  {
    src: "/webflow/IMG_4773.jpeg",
    alt: "Amsterdam",
    caption: "Amsterdam",
  },
  {
    src: "/webflow/IMG_1693.jpg",
    alt: "Northern Quebec",
    caption: "Northern Quebec",
  },
  {
    src: "/webflow/IMG_2289.jpeg",
    alt: "Maui, Hawaii",
    caption: "Maui, Hawaii",
  },
  {
    src: "/webflow/IMG_1118.jpeg",
    alt: "Bhor, India",
    caption: "Bhor, India",
  },
  {
    src: "/webflow/65fe6ff7a468bd6cc63ea253_092C2D90-5A20-46A4-9937-4AD6A9153AD2.jpg",
    alt: "Bookshelves",
    caption: "Always finding myself in a bookstore or a library",
  },
  {
    src: "/webflow/65fe6ff299264040018ebac0_0E15E9F1-B3B1-43DE-9D9E-9D797A5A5628.jpg",
    alt: "Boardwalk in LA",
    caption: "Boardwalk in LA",
  },
  {
    src: "/webflow/65fe6ff06f3d12acedfe4f01_BBDD3EAD-91CC-4A4F-83CC-A268DC56DBB4.jpg",
    alt: "Griffith Observatory, LA",
    caption: "Griffith Observatory, LA",
  },
  {
    src: "/webflow/65fe6ff06f3d12acedfe4f33_87A48D7F-A125-4B27-BC3C-A63B80F184D2.jpg",
    alt: "Hogwarts Castle",
    caption: "Hogwarts Castle!",
  },
  {
    src: "/webflow/65fe6ff00e72437309163532_66A275C8-25E0-4145-8CCE-9E0C48AE630C.jpg",
    alt: "Pūpūkea Beach, Hawaii",
    caption: "Pūpūkea Beach, Hawaii",
  },
  {
    src: "/webflow/65fe6feebf27147c202764e1_B7DBBD75-00A0-4E1A-A089-FFE880B511BF.jpg",
    alt: "Christmas in New York",
    caption: "Christmas in New York!",
  },
  {
    src: "/webflow/IMG_3830.jpeg",
    alt: "Palais Garnier, Paris",
    caption: "Palais Garnier, Paris",
  },
  {
    src: "/webflow/65fe6ff0a19da4234007c66c_84A5B131-67A2-4B76-872D-DE7277629C07.jpg",
    alt: "Lake Tahoe",
    caption: "Lake Tahoe",
  },
  {
    src: "/webflow/65fe6ff222116c7ecc7d0113_IMG_0251_VSCO.jpg",
    alt: "New York City",
    caption: "New York City!",
  },
  {
    src: "/webflow/65fe6fec0e724373091632cf_4F604B41-2F04-4FB9-8DFB-E16AB7CC7880.jpg",
    alt: "Cobourg Beach",
    caption: "Cobourg Beach",
  },
  {
    src: "/webflow/65fe6fec8dbc1714a76e1d75_5A1AF22F-A1FE-4361-9344-0D2FE55D9549.jpg",
    alt: "Kapaleshwarar Temple, Chennai",
    caption: "Kapaleshwarar Temple, Chennai",
  },
  {
    src: "/webflow/IMG_5723.jpeg",
    alt: "Brienz, Switzerland",
    caption: "Brienz, Switzerland",
  },
  {
    src: "/webflow/65fe6febd378c3f2c5ff08ff_95116532-87C6-4115-B97B-6B8FA1A5E30A.jpg",
    alt: "Coit Tower",
    caption: "Coit Tower",
  },
  {
    src: "/webflow/65fe6ffaa8be02b90580a4e2_D008B014-F174-456F-9D15-13749C43939B.jpg",
    alt: "Manitoulin Island",
    caption: "Manitoulin Island",
  },
  {
    src: "/webflow/65fe6fedf0517f7d1d79a165_01989519-073D-49AF-9839-5DF8E6CAFF01.jpg",
    alt: "Views from my walk in Brampton",
    caption: "Views from my walk in Brampton",
  },
  {
    src: "/webflow/IMG_1591.jpeg",
    alt: "Venice, Italy",
    caption: "Venice, Italy",
  },
  {
    src: "/webflow/IMG_3615.jpeg",
    alt: "Elgin Winter Garden Theatre, Toronto",
    caption: "Elgin Winter Garden Theatre, Toronto",
  },
  {
    src: "/webflow/IMG_4584.jpeg",
    alt: "Dominican Republic",
    caption: "Dominican Republic",
  },
  {
    src: "/webflow/IMG_2408.jpeg",
    alt: "Casa Battló, Barcelona",
    caption: "Casa Battló, Barcelona",
  },
  {
    src: "/webflow/IMG_5237.jpg",
    alt: "Montreal, Quebec",
    caption: "Montreal, Quebec",
  },
  {
    src: "/webflow/ACCA8C2B-7E3C-4A0F-BF0A-C982DBD11B63.jpeg",
    alt: "Patrika Gate, Jaipiur",
    caption: "Patrika Gate, Jaipiur",
  },
  {
    src: "/webflow/41C1D7CF-47DF-4DAA-BEE5-3E2A714D8391.jpeg",
    alt: "Eraivikulam National Park, Munnar",
    caption: "Eraivikulam National Park, Munnar",
  },
  {
    src: "/webflow/4613A88C-AF3D-4600-9F8B-E81277773286.JPG",
    alt: "Backwaters, Alleppey",
    caption: "Backwaters, Alleppey",
  },
].map((photo) => ({ ...photo, src: asset(photo.src) }));
