import { CaseStudy } from "@/types";

export const caseStudies: CaseStudy[] = [
  {
    slug: "roblox",
    pageTitle: "ROBLOX PRODUCT DESIGN INTERNSHIP SUMMER 2023",
    subtitle: "Exploring the future of user safety at Roblox",
    skills: [
      "Competitive analysis",
      "Proof of concept design",
      "Cross-functional collaboration",
      "Data-driven decision making",
    ],
    results: [
      "Presented 11 proof of concept ideas and roadmap plans to stakeholders across the organization",
      "Established a framework to generate new data-driven opportunities for safety",
    ],
    timeline: "May - August 2023",
    team: [
      { name: "Tricia D'Antin", role: "Manager" },
      { name: "Minseung Song", role: "Mentor" },
    ],
    isNDA: true,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "How can Roblox leverage the data signals within the platform to prompt positive responses to behaviour which uplifted the Code of Conduct?",
          "This internship was focused on exploring the future of user safety at Roblox — using data, design, and cross-functional collaboration to identify new opportunities.",
        ],
      },
      {
        heading: "Part 1: Voice Safety Design Concepts",
        paragraphs: [
          "I conducted a competitive analysis of 20+ companies to understand how they approach voice safety. Working alongside a UX Researcher, I synthesized findings and presented impact and cross-functional requirements to stakeholders.",
        ],
      },
      {
        heading: "Part 2: Language Impact Analysis",
        paragraphs: [
          "Partnering with a Content Designer and Data Scientists, I mapped user journeys using platform data signals and developed quantitatively-defined user personas to ground design decisions in real user behaviour.",
        ],
      },
      {
        heading: "Part 3: Intervention Framework",
        paragraphs: [
          "I identified future opportunities across user journeys through cross-organization collaboration with designers, PMs, and engineers — ultimately developing MVP feature concepts within product timelines.",
        ],
      },
      {
        heading: "Key Learnings",
        subBlocks: [
          {
            heading: "Data-Driven Decisions",
            paragraphs: [
              "Data signals enable more informed user personas and behavioural understanding beyond qualitative research alone.",
            ],
          },
          {
            heading: "Presentation Effectiveness",
            paragraphs: [
              "Tailoring information delivery — replacing lengthy bullet points with visuals, using document walkthroughs — ensures stakeholder comprehension and decision-making.",
            ],
          },
          {
            heading: "Opportunity Identification",
            paragraphs: [
              "Coming in as the most junior member of the team, I didn't know if I was allowed to find something other than my assigned work interesting — but vocalizing my interests led to some of the most meaningful project work I did all summer.",
            ],
          },
          {
            heading: "Safety Mindset",
            paragraphs: [
              "Everyday features can be leveraged for nefarious means. Proactively considering misuse scenarios is part of responsible design.",
            ],
          },
        ],
      },
    ],
    gallery: [],
    specialThanks:
      "Thank you to Tricia, Minseung, Alex, Sonali, Kelly, and Yumo for the mentorship, guidance, and making this summer unforgettable.",
    relatedWork: ["zynga", "kpmg"],
  },
  {
    slug: "kpmg",
    pageTitle: "KPMG PRODUCT MANAGEMENT INTERNSHIP FALL 2022",
    subtitle: "Building internal tools for tax practitioners at KPMG",
    skills: [
      "Cross-functional collaboration",
      "Product launch",
      "Stakeholder management",
      "Requirements scoping",
    ],
    results: [
      "Led the redesign of the internal homepage used by thousands of tax practitioners",
      "Scoped and delivered new project requirements for the product team",
    ],
    timeline: "September - December 2022",
    team: [],
    isNDA: true,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "At KPMG, I worked within the internal product team to redesign the internal homepage and work with stakeholders to scope out new projects — bridging the gap between technical capabilities and user needs for tax practitioners.",
        ],
      },
      {
        heading: "Redesigning the Internal Homepage",
        paragraphs: [
          "The existing internal homepage was cluttered and difficult to navigate. I led interviews with practitioners to understand pain points, synthesized findings into actionable requirements, and collaborated with designers and engineers to deliver a cleaner, more intuitive experience.",
        ],
      },
      {
        heading: "Stakeholder Collaboration",
        paragraphs: [
          "Working across multiple practice areas, I facilitated workshops to prioritize features and align stakeholders on the product roadmap. This involved navigating competing priorities and building consensus across teams.",
        ],
      },
      {
        heading: "Key Learnings",
        subBlocks: [
          {
            heading: "Internal Products Deserve the Same Rigour",
            paragraphs: [
              "Internal tools are often deprioritized — but the practitioners using them every day deserve thoughtful design just as much as external customers.",
            ],
          },
          {
            heading: "Stakeholder Management at Scale",
            paragraphs: [
              "Managing a product at a firm with thousands of employees taught me how to communicate clearly, prioritize ruthlessly, and build trust across diverse groups.",
            ],
          },
        ],
      },
    ],
    gallery: [],
    relatedWork: ["roblox", "zynga"],
  },
  {
    slug: "accuweather",
    pageTitle: "ACCUWEATHER PRODUCT DESIGN INTERNSHIP WINTER 2022",
    subtitle: "Designing the first weather app for Android Automotive OS",
    skills: [
      "Client collaboration",
      "Visual design iterations",
      "Designing for driving contexts",
    ],
    results: [
      "Launched the first AAOS weather app across 64,000 Polestar 2 vehicles",
      "Presented improvement recommendations to Google for AAOS templates",
      "App available on the Google Play Store",
    ],
    timeline: "January - April 2022",
    team: [
      { name: "Lance Xie", role: "Designer" },
      { name: "Brandon Wallace", role: "Product Manager" },
      { name: "Sebastian Valencia", role: "Engineer" },
      { name: "Sherish Sohaib", role: "Engineer" },
      { name: "Luna Ticeu", role: "QA" },
      { name: "Kavithan Ranjagunathas", role: "QA" },
    ],
    isNDA: false,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "How can we build a weather application satisfying the guidelines of Android Automotive OS (AAOS) while ensuring that required information is displayed in an intuitive and clear way?",
          "Android Automotive OS is Google's standalone entertainment system for vehicle dashboards — distinct from Android Auto, which requires a connected smartphone.",
        ],
      },
      {
        heading: "Design Constraints",
        subBlocks: [
          {
            heading: "Template Restrictions",
            paragraphs: [
              "Weather apps weren't specifically addressed in AAOS guidelines. We had to adapt weather content into existing categories: communication, media, and driving.",
            ],
          },
          {
            heading: "Brand Compliance",
            paragraphs: [
              "AccuWeather's brand colors, icons, and copy had to be maintained throughout — limiting our visual vocabulary.",
            ],
          },
          {
            heading: "Emerging Technology",
            paragraphs: [
              "Engineers worked with emulators, discovering new AAOS limitations daily. Design and engineering had to iterate concurrently.",
            ],
          },
          {
            heading: "Scope Management",
            paragraphs: [
              "A six-week timeline required strict MVP feature selection to prevent scope creep.",
            ],
          },
        ],
      },
      {
        heading: "Information Architecture",
        paragraphs: [
          "We defined three app states: Drive, Parked, and Error — and for each state, categorized core vs. optional information. This content-first approach was unconventional but critical for a constrained environment.",
        ],
      },
      {
        heading: "Design for Driving Principles",
        listItems: [
          "Keep information current and glanceable",
          "Encourage hands-on driving",
          "Prioritize driving tasks",
          "Discourage distraction",
        ],
        paragraphs: [
          "Technical requirements included: all user flows limited to 5 steps maximum, large and distinct interaction targets, and low cognitive load for all decision-making.",
        ],
      },
      {
        heading: "Visual Exploration",
        paragraphs: [
          "We explored five navigation bar options before settling on Search + a dynamic Alert button (outline when inactive, filled when active). Settings were excluded due to low usage frequency; a home shortcut was removed as the back button was redundant.",
          "The home screen went through three major iterations — from dynamic backgrounds (ruled out by technical constraints) to a focused essentials view, to the final list-based layout that separated important information while keeping everything else one step away.",
        ],
      },
      {
        heading: "Future Proofing",
        paragraphs: [
          "After launch, we collaborated with Google's Android Automotive team to identify guideline limitations and propose new templates — contributing to the framework's future expansion.",
        ],
      },
      {
        heading: "Key Learnings",
        subBlocks: [
          {
            heading: "Leading Design Discussions",
            paragraphs: [
              "Rationale-based decisions are essential. Defending your choices while genuinely incorporating stakeholder feedback requires preparation and confidence.",
            ],
          },
          {
            heading: "Research Impact",
            paragraphs: [
              "Visiting a Volvo dealership to understand the actual dashboard experience proved more valuable than any emulator walkthrough.",
            ],
          },
        ],
      },
    ],
    gallery: [],
    specialThanks:
      "Thank you to the TribalScale design team — Shruti, Lance, Dave, John, and Eaodin — for the mentorship and collaboration.",
    relatedWork: ["kpmg", "tpc"],
  },
  {
    slug: "cookies",
    pageTitle: "ONTARIO DIGITAL SERVICE PRODUCT DESIGN INTERNSHIP SUMMER 2021",
    subtitle:
      "Defining Ontario.ca's privacy policy and cookie consent banner",
    skills: [
      "Content design",
      "Accessibility",
      "Government design standards",
      "Stakeholder alignment",
    ],
    results: [
      "Defined the privacy policy and cookie consent banner for Ontario.ca",
      "Ensured compliance with provincial privacy legislation",
    ],
    timeline: "May - August 2021",
    team: [],
    isNDA: false,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "At the Ontario Digital Service, I worked on defining the privacy policy and cookie consent experience for Ontario.ca — one of the most visited government websites in Canada.",
        ],
      },
      {
        heading: "The Challenge",
        paragraphs: [
          "Government websites face a unique challenge: they must be transparent, legally compliant, and accessible — all while communicating to a diverse public audience. The cookie consent banner needed to be clear enough for all users while satisfying legal requirements.",
        ],
      },
      {
        heading: "Process",
        paragraphs: [
          "I worked with legal, accessibility, and product stakeholders to align on requirements, drafted content in plain language, and designed the banner experience to be non-intrusive but informative.",
        ],
      },
      {
        heading: "Key Learnings",
        subBlocks: [
          {
            heading: "Plain Language is a Design Tool",
            paragraphs: [
              "Government content must serve everyone — clear, concise language is not just good writing, it is an accessibility requirement.",
            ],
          },
          {
            heading: "Alignment Across Disciplines",
            paragraphs: [
              "Getting legal, product, and design teams to agree on a single implementation required significant stakeholder management.",
            ],
          },
        ],
      },
    ],
    gallery: [],
    relatedWork: ["olt", "tpc"],
  },
  {
    slug: "tpc",
    pageTitle: "KW PREGNANCY CENTER DONATION HUB",
    subtitle: "Creating a donation hub for the KW Pregnancy Center",
    skills: [
      "Interaction design",
      "Engineering collaboration",
      "User research",
      "Non-profit design",
    ],
    results: [
      "Created an admin matching portal that facilitated a 200% increase in donation matches for new mothers",
    ],
    timeline: "Summer 2021",
    team: [],
    isNDA: false,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "The KW Pregnancy Center connects new mothers in need with donors who have items to give. The existing process was entirely manual — staff had to match donors and recipients by hand, which was slow and error-prone.",
        ],
      },
      {
        heading: "The Problem",
        paragraphs: [
          "How might we help The Pregnancy Center manage donations more efficiently, so that more mothers can receive the items they need, faster?",
        ],
      },
      {
        heading: "Design Process",
        paragraphs: [
          "I conducted interviews with staff to understand the matching workflow, identified key bottlenecks, and designed an admin portal that automated the matching process and gave staff visibility into donation status.",
        ],
      },
      {
        heading: "Key Learnings",
        subBlocks: [
          {
            heading: "Design for the Admin, Not Just the End User",
            paragraphs: [
              "The real unlock here was making the staff's job easier — which in turn meant more matches for mothers. Sometimes the most impactful design is invisible to the end user.",
            ],
          },
          {
            heading: "Engineering Collaboration",
            paragraphs: [
              "Working closely with developers from the start ensured the designs were feasible and reduced rework during implementation.",
            ],
          },
        ],
      },
    ],
    gallery: [],
    relatedWork: ["community-fridge", "jump-math"],
  },
  {
    slug: "community-fridge",
    pageTitle: "KW COMMUNITY FRIDGE SCHEDULING PORTAL",
    subtitle: "Designing a donation scheduling portal for the KW Community Fridge",
    skills: ["Interaction design", "Scheduling UX", "Non-profit design"],
    results: [
      "Designed a scheduling portal to streamline donation drop-offs at the KW Community Fridge",
    ],
    timeline: "Fall 2021",
    team: [],
    isNDA: false,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "The KW Community Fridge is a free food-sharing initiative that relies on community donations. Coordinating drop-off times was chaotic without a dedicated scheduling system.",
        ],
      },
      {
        heading: "Process",
        paragraphs: [
          "I designed a scheduling portal that allowed donors to book a time slot for drop-offs, reducing crowding and making it easier for organizers to manage supply.",
        ],
      },
      {
        heading: "Key Learnings",
        subBlocks: [
          {
            heading: "Simplicity for All Users",
            paragraphs: [
              "The user base ranged from tech-savvy young adults to older community members. The interface had to be intuitive enough for everyone.",
            ],
          },
        ],
      },
    ],
    gallery: [],
    relatedWork: ["tpc", "jump-math"],
  },
  {
    slug: "jump-math",
    pageTitle: "JUMP MATH ASSESSMENT PLATFORM",
    subtitle: "Designing an assessment creation platform for Jump Math",
    skills: ["Product design", "EdTech", "Teacher experience design"],
    results: [
      "Designed an assessment creation platform to help teachers build and deploy math assessments",
    ],
    timeline: "Fall 2022",
    team: [],
    isNDA: false,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Jump Math is a non-profit dedicated to improving math education. Teachers using Jump Math's curriculum needed a tool to create and manage assessments — something that didn't exist in their ecosystem.",
        ],
      },
      {
        heading: "Process",
        paragraphs: [
          "I worked with teachers and Jump Math staff to understand assessment workflows, mapped the end-to-end journey from question creation to student delivery, and designed an interface that felt natural within their existing teaching practice.",
        ],
      },
      {
        heading: "Key Learnings",
        subBlocks: [
          {
            heading: "Teachers are Power Users",
            paragraphs: [
              "Teachers have complex workflows and strong opinions about their tools. Listening deeply to their frustrations with existing solutions was the most valuable research activity.",
            ],
          },
        ],
      },
    ],
    gallery: [],
    relatedWork: ["tpc", "community-fridge"],
  },
  {
    slug: "dr-pill",
    pageTitle: "DR. PILL — MEDICAL INTAKE REDESIGN",
    subtitle: "Improving medical intake practices for the elderly",
    skills: [
      "Healthcare UX",
      "Accessibility design",
      "User research",
      "Prototyping",
    ],
    results: [
      "Designed a medical intake experience that reduces cognitive load for elderly patients",
    ],
    timeline: "Fall 2023",
    team: [],
    isNDA: false,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Medical intake forms are notoriously difficult to use — especially for elderly patients who may have limited digital literacy, vision impairments, or cognitive challenges. Dr. Pill reimagines the intake experience to be more accessible and human.",
        ],
      },
      {
        heading: "Process",
        paragraphs: [
          "We conducted contextual interviews with elderly users and their caregivers to understand barriers in the current intake process, then prototyped and tested multiple solutions focused on reducing cognitive load and improving clarity.",
        ],
      },
      {
        heading: "Key Learnings",
        subBlocks: [
          {
            heading: "Accessibility is Not Optional",
            paragraphs: [
              "Designing for edge cases — low vision, motor impairments, digital unfamiliarity — often produces better experiences for everyone.",
            ],
          },
        ],
      },
    ],
    gallery: [],
    relatedWork: ["smartstop", "howl"],
  },
  {
    slug: "leafup",
    pageTitle: "LEAFUP — SUSTAINABLE UPCYCLING",
    subtitle: "Promoting sustainable practices through gamified upcycling",
    skills: ["Gamification", "Sustainability design", "Mobile UX"],
    results: ["WLU Design for Change Finalist 2021"],
    timeline: "2021",
    team: [],
    isNDA: false,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "LeafUp is a gamified upcycling platform that encourages users to repurpose items they would otherwise discard — turning sustainable behaviour into a rewarding experience.",
        ],
      },
      {
        heading: "Process",
        paragraphs: [
          "We identified that the main barrier to sustainable behaviour was motivation — not knowledge. By applying gamification mechanics (points, streaks, community challenges), we designed a system that made doing good feel good.",
        ],
      },
    ],
    gallery: [],
    relatedWork: ["smartstop", "howl"],
  },
  {
    slug: "olt",
    pageTitle: "ONTARIO LAND TRIBUNAL WEBSITE REDESIGN",
    subtitle: "Redesigning the Ontario Land Tribunal's website",
    skills: [
      "Government UX",
      "Information architecture",
      "Accessibility",
      "Content design",
    ],
    results: [
      "Redesigned the Ontario Land Tribunal website to improve navigability for legal professionals and the public",
    ],
    timeline: "Summer 2021",
    team: [],
    isNDA: false,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "The Ontario Land Tribunal handles land use planning and appeals in Ontario. Its website served both legal professionals and members of the public — a wide audience with very different needs.",
        ],
      },
      {
        heading: "Process",
        paragraphs: [
          "I conducted a heuristic evaluation of the existing site, performed user research with both legal professionals and general public users, and redesigned the information architecture and visual design to serve both audiences more effectively.",
        ],
      },
    ],
    gallery: [],
    relatedWork: ["cookies", "community-fridge"],
  },
  {
    slug: "smartstop",
    pageTitle: "SMARTSTOP — TRAFFIC & PARKING",
    subtitle: "Improving traffic and parking flow around the city",
    skills: ["Mobile UX", "Civic tech", "Prototyping"],
    results: ["First design project — exploring urban mobility challenges"],
    timeline: "Fall 2020",
    team: [],
    isNDA: false,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "SmartStop was my first product design project — an exploration of how technology could reduce traffic congestion and help drivers find parking more efficiently.",
          "This project was where I fell in love with the product design process: understanding a problem deeply, generating ideas, and prototyping solutions.",
        ],
      },
      {
        heading: "Key Learnings",
        paragraphs: [
          "Starting with user needs — not features — was the biggest lesson. It sounds obvious, but as a first-time designer, it took real practice to stop jumping to solutions.",
        ],
      },
    ],
    gallery: [],
    relatedWork: ["howl", "leafup"],
  },
  {
    slug: "howl",
    pageTitle: "HOWL — TEAM COMMUNICATION",
    subtitle: "Enabling effective communication on product teams",
    skills: ["Product design", "Team collaboration tools", "UX research"],
    results: ["Second design project — exploring team communication challenges"],
    timeline: "Fall 2020",
    team: [],
    isNDA: false,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Howl was my second design project — a communication tool designed to reduce information overload and improve async communication on product teams.",
          "The challenge was distinguishing Howl from existing tools like Slack or Notion. What unique problem could it solve?",
        ],
      },
      {
        heading: "Key Learnings",
        paragraphs: [
          "Competitive analysis is not just about features — it's about understanding what emotional and functional jobs existing tools are hired to do, and where the gaps are.",
        ],
      },
    ],
    gallery: [],
    relatedWork: ["smartstop", "leafup"],
  },
  {
    slug: "zynga",
    pageTitle: "ZYNGA PRODUCT MANAGEMENT INTERNSHIP WINTER 2024",
    subtitle: "Diving into data-driven product management at Zynga",
    skills: [
      "A/B testing",
      "Hypothesis-driven experiments",
      "Writing feature specification documents",
      "Cross-functional collaboration",
    ],
    results: [
      "Wrote over 10 readouts summarizing results for various experiments and investigations",
      "Delivered 3 new feature requirement specification documents in a cross-functional team",
    ],
    timeline: "January - April 2024",
    team: [
      {
        name: "Kayla Walker",
        role: "Manager",
        linkedIn: "https://www.linkedin.com/in/kayla-walker/",
      },
      {
        name: "Deanna Danelon",
        role: "Mentor",
        linkedIn: "https://www.linkedin.com/in/deannadanelon/",
      },
    ],
    isNDA: true,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "At Zynga, I worked on the Words with Friends team — focused on user growth and acquisition through data-driven product management. My work fell into four areas:",
        ],
        listItems: [
          "Hypothesis-Driven Experiments",
          "Feature Requirements",
          "Player Experience Understanding",
          "Metric Investigations",
        ],
      },
      {
        heading: "Hypothesis-Driven Experiments",
        paragraphs: [
          "I collaborated with the Analytics team to create custom datasets and launch A/B tests targeting specific audiences for the Clubs Daily Puzzle feature — monitoring metrics and writing readouts throughout.",
        ],
      },
      {
        heading: "Feature Requirements",
        paragraphs: [
          "I wrote three product specification documents: two addressing localization and player retention, and one solving user acquisition flow issues with new taxonomy and third-party integration coordination.",
        ],
      },
      {
        heading: "Player Experience Understanding",
        paragraphs: [
          "Through secondary research and primary user interviews, I mapped the player journey and revamped the FAQ page based on a deeper understanding of player needs.",
        ],
      },
      {
        heading: "Metric Investigations",
        paragraphs: [
          "I identified root causes of unusual metric changes through ad-hoc and real-time investigations — including on-call duties during my final week.",
        ],
      },
      {
        heading: "Key Learnings",
        subBlocks: [
          {
            heading: "A/B Testing Execution",
            paragraphs: [
              "Successful tests require clear structure, routine monitoring, and effective communication — with defined key metrics and impact tracking from day one.",
            ],
          },
          {
            heading: "Data Validation",
            paragraphs: [
              "The numbers can be wrong. Know how, why, and when — always validate data sources before drawing conclusions about user behaviour.",
            ],
          },
          {
            heading: "Feature Prioritization",
            paragraphs: [
              "I used the RICE framework (Reach, Impact, Confidence, Effort) to balance business impact against implementation effort when prioritizing new features.",
            ],
          },
        ],
      },
    ],
    gallery: [],
    specialThanks:
      "Thank you to Kayla, Deanna, Rebex, Maitry, Stuart, Rebecca, Ian, and Liam for making the Toronto office feel like home.",
    relatedWork: ["deep-tech", "roblox"],
  },
  {
    slug: "deep-tech",
    pageTitle: "BDC VENTURE CAPITAL INTERNSHIP FALL 2024",
    subtitle: "Defining an investment thesis for deep tech at BDC",
    skills: [
      "Investment research",
      "Thesis development",
      "Market analysis",
      "Venture capital",
    ],
    results: [
      "Defined a deep tech investment thesis for BDC's venture arm",
      "Conducted landscape analysis across emerging deep tech sectors",
    ],
    timeline: "September - December 2024",
    team: [],
    isNDA: true,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "At BDC Capital, I worked on developing an investment thesis for deep tech — spanning areas like advanced manufacturing, AI infrastructure, quantum computing, and climate tech.",
        ],
      },
      {
        heading: "Process",
        paragraphs: [
          "I conducted landscape analyses across target sectors, synthesized market signals and founder conversations into a structured thesis, and presented findings to the investment team.",
        ],
      },
      {
        heading: "Key Learnings",
        subBlocks: [
          {
            heading: "Conviction Requires Evidence",
            paragraphs: [
              "Good investment theses don't emerge from intuition alone — they require rigorous research, pattern recognition across many data points, and the willingness to update views when new evidence arrives.",
            ],
          },
          {
            heading: "Founders Build the Future",
            paragraphs: [
              "Speaking with founders across deep tech sectors was the most valuable part of the role. Their clarity of vision — and the problems they chose to solve — consistently revealed more about market opportunities than any research report.",
            ],
          },
        ],
      },
    ],
    gallery: [],
    relatedWork: ["zynga", "roblox"],
  },
];
