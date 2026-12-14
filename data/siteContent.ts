import { GalleryPhoto } from "@/types";

import { webflowAsset } from "./webflow";

const asset = webflowAsset;

export const siteAssets = {
  heroIllustration: asset("/webflow/6635b1f52bb6e0a5dec0ea6f_hero.svg"),
  landingPortrait: asset("/webflow/IMG_0190.webp"),
  footerPortrait: asset("/webflow/65ed342da756275eb6afb2b5_IMG_0410.webp"),
  linkedInIcon: asset(
    "/webflow/65dfc56d4809d7a6eca2e019_LinkedIn_icon_circle.svg.png",
  ),
  mailIcon: asset("/webflow/65ed3743ce96860741f05b5f_mail.png"),
  resume: asset(
    "/webflow/678c81c05ec190519e653bdf_VyomeshIyengarWebsite2025.pdf",
  ),
  aboutPortrait: asset(
    "/webflow/65dc24118748b962f8f818a4_9D520082-FF36-4BA0-9566-C1AB6EE54DBF.webp",
  ),
};

export const aboutSideQuests = [
  {
    title: "EngPlay Presents: The Asscrack Bandit Returns",
    imageSrc:
      "/webflow/65ed4c8e4defce80eb2f9e7a_28606b5b-a688-4664-b77a-a3c35ccef539%201.webp",
    imageAlt: "Me and my co-director holding bouquets in front of the play's title slide",
    description:
      'My roommate and I directed a play! Titled "EngPlay Presents: The Asscrack Bandit Returns", it was based off of the sitcom Community by Dan Harmon. Yes I do have a video, and yes the toilet humor went over great with the audience of primarily university students.',
  },
  {
    title: "TILE 2.0",
    imageSrc:
      "/webflow/65ed4d477f57a313b756dfcf_343731312_1521693815329520_7924638794086494857_n%201.webp",
    imageAlt: "Two organizers in matching sweatshirts fist-bumping in front of a Blueprint 'tech for social good' banner",
    description:
      "We put together a designathon! In a full circle moment, we worked with the team at UW/UX to organize 'TILE 2.0' an in-person designathon with attendees from across 5 schools in Ontario.",
  },
  {
    title: "Tech for Social Good",
    imageSrc: "/webflow/65ed4e9e59ef35193f5ca9c2_IMG_8879%201.webp",
    imageAlt: "A large Blueprint team posing together in a crowded room",
    description:
      "Building tech for social good! I recently completed 8 terms on the team, with my last two terms as Co-President. I focused on developing processes on the craft side of the team, and organizing events on the community side.",
  },
  {
    title: "Mamdani for Mayor",
    imageSrc: "/assets/mamdani.webp",
    imageAlt: "Me taking a selfie on a New York street, holding a campaign sign",
    description:
      "I went canvassing for the Mamdani for Mayor campaign in NYC during the Fall of 2025! Across three months I knocked on the doors of hundreds of New Yorkers, discussing policy agendas, their concerns, and how they could get involved with their communities. Participating in a grassroots movement (even in a small way) was an incredible opportunity, and I loved every minute of it.",
  },
].map((quest) => ({ ...quest, imageSrc: asset(quest.imageSrc) }));

export const aboutGallery: GalleryPhoto[] = [
  {
    src: "/webflow/65fe6fed41e900427daac00d_B421781C-60ED-4269-88B4-53A0C7A390D4.webp",
    alt: "Orange sunset over the water and beach at Waikiki, Hawaii",
    caption: "Waikiki Beach, Hawaii",
  },
  {
    src: "/webflow/65fe6ff8657ce4a7d719f7b8_A2E7CE08-1C79-454D-98A8-3AECBE72ADB5.webp",
    alt: "Glowing green jellyfish at the Biodome",
    caption: "Jellyfishes at the Biodome!",
  },
  {
    src: "/webflow/65fe6ff7657ce4a7d719f74a_2DA2640E-ACCD-4200-A749-DEB9D27E3F13.webp",
    alt: "A faint rainbow behind palm trees under a deep blue sky",
    caption: "Rainbow on the beach",
  },
  {
    src: "/webflow/65fe6ff690b46b4370c4c1e9_9919083A-6EFF-457F-9B01-E29218A59C6C.webp",
    alt: "Sunset on the horizon seen over an airplane wing",
    caption: "Views from the airplane",
  },
  {
    src: "/webflow/65fe6ff946fc9443c504130b_6FC6D667-8DEB-421B-97D9-5863AF741D6F.webp",
    alt: "Waipoo Falls framed by ferns and tropical trees",
    caption: "Waipoo Falls",
  },
  {
    src: "/webflow/65fe6ffaf0517f7d1d79aac6_E4A675A5-0906-4144-9BE1-8021EAB4F525.webp",
    alt: "Orange and yellow autumn leaves against a blue sky in Algonquin Park",
    caption: "Algonquin Park",
  },
  {
    src: "/webflow/IMG_9194.webp",
    alt: "Pink and orange sunset over the river from Pier 94 in New York",
    caption: "Pier 94, New York",
  },
  {
    src: "/webflow/IMG_1444.webp",
    alt: "A bright yellow house with a blue door in Burano, Italy",
    caption: "Burano, Italy",
  },
  {
    src: "/webflow/65fe6ff390b46b4370c4bfec_1D73A7EA-932A-4F6C-BEC3-D6F831925895.webp",
    alt: "A blue statue of a child with raised arms in front of the Chicago skyline",
    caption: "Chicago",
  },
  {
    src: "/webflow/65fe6ff9f0517f7d1d79aa9c_2CBE1EFE-81A2-4151-8D36-9DE04D3B0FD2.webp",
    alt: "Snow-covered slopes and evergreen forest in Whistler, seen from above",
    caption: "Whistler, BC",
  },
  {
    src: "/webflow/65fe6ffa41e900427daacb4e_9A9D4EEB-79B4-43AB-97F5-963E6703B0AA.webp",
    alt: "Tall palm trees along a garden path in Dubai",
    caption: "Dubai",
  },
  {
    src: "/webflow/65fe6ff5a11db0de2defad6c_B09BB4A1-ABF6-4222-B968-4C81DDDFB518.webp",
    alt: "Red seats and curved balconies inside Carnegie Hall",
    caption: "Carnegie Hall",
  },
  {
    src: "/webflow/65fe7001ce9ca62b68e14aee_C3879928-C740-4FD8-A1F6-F9C231355920.webp",
    alt: "Evening sun on a lawn with trees, with the rapids near Niagara Falls behind",
    caption: "Niagara Falls",
  },
  {
    src: "/webflow/65fe6ffd1ad009d27afe289b_EECB16F2-6666-4795-926B-C2FBCA301894.webp",
    alt: "A brick path under palm trees in Puttaparthi",
    caption: "Puttaparthi",
  },
  {
    src: "/webflow/IMG_9571.webp",
    alt: "A tall stained glass window inside the Duomo di Milano",
    caption: "Duomo di Milano, Italy",
  },
  {
    src: "/webflow/65fe6ffca8be02b90580a5ba_6544C792-A26E-4537-9A5E-7AF151EEADA6.webp",
    alt: "A yellow house with an iron gate behind a leafy tree in San Francisco",
    caption: "San Francisco",
  },
  {
    src: "/webflow/IMG_6652.webp",
    alt: "The snowy peak of the Matterhorn above Zermatt at dusk",
    caption: "Zermatt, Switzerland",
  },
  {
    src: "/webflow/IMG_0289.webp",
    alt: "Colourful lakeside houses and boats on Lake Como",
    caption: "Lake Como, Italy",
  },
  {
    src: "/webflow/IMG_4773.webp",
    alt: "A narrow canal between tall grasses at sunset in Amsterdam",
    caption: "Amsterdam",
  },
  {
    src: "/webflow/IMG_1693.webp",
    alt: "A car on a snowy road through the forest in Northern Quebec",
    caption: "Northern Quebec",
  },
  {
    src: "/webflow/IMG_2289.webp",
    alt: "Palm trees over a parking lot and the ocean after sunset in Maui",
    caption: "Maui, Hawaii",
  },
  {
    src: "/webflow/IMG_1118.webp",
    alt: "A silhouetted tree over a lake and hills at dusk in Bhor, India",
    caption: "Bhor, India",
  },
  {
    src: "/webflow/65fe6ff7a468bd6cc63ea253_092C2D90-5A20-46A4-9937-4AD6A9153AD2.webp",
    alt: "A narrow aisle between tall, packed bookshelves",
    caption: "Always finding myself in a bookstore or a library",
  },
  {
    src: "/webflow/65fe6ff299264040018ebac0_0E15E9F1-B3B1-43DE-9D9E-9D797A5A5628.webp",
    alt: "A lit Ferris wheel on the Santa Monica Pier at night",
    caption: "Boardwalk in LA",
  },
  {
    src: "/webflow/65fe6ff06f3d12acedfe4f01_BBDD3EAD-91CC-4A4F-83CC-A268DC56DBB4.webp",
    alt: "The Griffith Observatory dome with the Los Angeles skyline behind",
    caption: "Griffith Observatory, LA",
  },
  {
    src: "/webflow/65fe6ff06f3d12acedfe4f33_87A48D7F-A125-4B27-BC3C-A63B80F184D2.webp",
    alt: "Hogwarts castle lit up at night at a theme park",
    caption: "Hogwarts Castle!",
  },
  {
    src: "/webflow/65fe6ff00e72437309163532_66A275C8-25E0-4145-8CCE-9E0C48AE630C.webp",
    alt: "Waves, black rocks and sand at Pūpūkea Beach under a bright sun",
    caption: "Pūpūkea Beach, Hawaii",
  },
  {
    src: "/webflow/65fe6feebf27147c202764e1_B7DBBD75-00A0-4E1A-A089-FFE880B511BF.webp",
    alt: "The lit Rockefeller Center Christmas tree at night",
    caption: "Christmas in New York!",
  },
  {
    src: "/webflow/IMG_3830.webp",
    alt: "Painted ceilings and gilded arches inside the Palais Garnier",
    caption: "Palais Garnier, Paris",
  },
  {
    src: "/webflow/65fe6ff0a19da4234007c66c_84A5B131-67A2-4B76-872D-DE7277629C07.webp",
    alt: "A dog drinking at the pebbled shore of Lake Tahoe",
    caption: "Lake Tahoe",
  },
  {
    src: "/webflow/65fe6ff222116c7ecc7d0113_IMG_0251_VSCO.webp",
    alt: "A lit white cupola topped by a golden statue against the night sky in New York",
    caption: "New York City!",
  },
  {
    src: "/webflow/65fe6fec0e724373091632cf_4F604B41-2F04-4FB9-8DFB-E16AB7CC7880.webp",
    alt: "Crowds silhouetted on Cobourg Beach under a pink and purple sunset",
    caption: "Cobourg Beach",
  },
  {
    src: "/webflow/65fe6fec8dbc1714a76e1d75_5A1AF22F-A1FE-4361-9344-0D2FE55D9549.jpg",
    alt: "Colourful carved figures covering the tower of Kapaleshwarar Temple",
    caption: "Kapaleshwarar Temple, Chennai",
  },
  {
    src: "/webflow/IMG_5723.webp",
    alt: "Wooden houses framing a view of mountains and a lake in Brienz",
    caption: "Brienz, Switzerland",
  },
  {
    src: "/webflow/65fe6febd378c3f2c5ff08ff_95116532-87C6-4115-B97B-6B8FA1A5E30A.webp",
    alt: "Coit Tower lit orange against a deep blue night sky",
    caption: "Coit Tower",
  },
  {
    src: "/webflow/65fe6ffaa8be02b90580a4e2_D008B014-F174-456F-9D15-13749C43939B.webp",
    alt: "A wire stick figure sculpture beside a barrel grill in the woods on Manitoulin Island",
    caption: "Manitoulin Island",
  },
  {
    src: "/webflow/65fe6fedf0517f7d1d79a165_01989519-073D-49AF-9839-5DF8E6CAFF01.webp",
    alt: "Sunset over an icy river with snowy banks in Brampton",
    caption: "Views from my walk in Brampton",
  },
  {
    src: "/webflow/IMG_1591.webp",
    alt: "A small stone bridge over a canal between pink buildings in Venice",
    caption: "Venice, Italy",
  },
  {
    src: "/webflow/IMG_3615.webp",
    alt: "Painted walls and leaf-covered ceiling inside the Elgin Winter Garden Theatre",
    caption: "Elgin Winter Garden Theatre, Toronto",
  },
  {
    src: "/webflow/IMG_4584.webp",
    alt: "Cows grazing beside a river in a green valley in the Dominican Republic",
    caption: "Dominican Republic",
  },
  {
    src: "/webflow/IMG_2408.webp",
    alt: "Curved blue tiled walls and wooden windows in the Casa Batlló courtyard",
    caption: "Casa Batlló, Barcelona",
  },
  {
    src: "/webflow/IMG_5237.webp",
    alt: "A domed stone basilica under a cloudy blue sky in Montreal",
    caption: "Montreal, Quebec",
  },
  {
    src: "/webflow/ACCA8C2B-7E3C-4A0F-BF0A-C982DBD11B63.webp",
    alt: "Brightly painted arches and ceiling at Patrika Gate in Jaipur",
    caption: "Patrika Gate, Jaipur",
  },
  {
    src: "/webflow/41C1D7CF-47DF-4DAA-BEE5-3E2A714D8391.webp",
    alt: "Misty green hills under a cloudy sky in Eravikulam National Park",
    caption: "Eravikulam National Park, Munnar",
  },
  {
    src: "/webflow/4613A88C-AF3D-4600-9F8B-E81277773286.webp",
    alt: "A house with palm trees and a small boat on the backwaters of Alleppey",
    caption: "Backwaters, Alleppey",
  },
].map((photo) => ({ ...photo, src: asset(photo.src) }));
