import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

// ═══════════════════════════════════════════════════════════════════════
//  YOUR DETAILS — edit everything in this file marked "EDIT ME".
//  Projects and blog posts live in their own files — see README.md.
// ═══════════════════════════════════════════════════════════════════════

const person: Person = {
  firstName: "Jovan", // EDIT ME
  lastName: "Yeo", // EDIT ME
  name: "Jovan Yeo Kaisheng", // EDIT ME
  role: "Game Development Student",
  avatar: "/images/avatar.jpg", // EDIT ME — replace public/images/avatar.jpg with your photo
  email: "jovanyeokaisheng@gmail.com",
  location: "Asia/Singapore", // EDIT ME — IANA time zone, e.g. 'Asia/Singapore', 'Europe/London'
  languages: ["English"], // EDIT ME — leave the array empty to hide
  locale: "en",
};

const newsletter: Newsletter = {
  display: false, // set to true if you hook up a newsletter (see once-ui.config.ts)
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>Occasional updates on what I'm building and learning</>,
};

const social: Social = [
  // Links are automatically displayed. essential: true also shows them on the About page.
  // Remove any you don't use. Icons available in src/resources/icons.ts
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/blacknif",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/jovan-yeo-kaisheng/",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

// ─── HOME PAGE ──────────────────────────────────────────────────────────
const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Hi, I'm Jovan.</>, // EDIT ME
  featured: {
    display: true, // set to false to hide the "Featured work" badge
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Temasek: A Merchant's Journey</strong>{" "}
        {/* EDIT ME — name of the project you want to feature */}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/temasek-a-merchants-journey", // /work/<project-file-name>
  },
  subline: (
    // EDIT ME — a short intro under the headline
    <>
      Game development student at Nanyang Polytechnic and aspiring software developer.
    </>
  ),
  // EDIT ME — projects shown on the home page, in order (file names without .mdx)
  featuredProjects: ["temasek-a-merchants-journey", "ahma-remember-or-not", "anti-drug-jam-2026"],
};

// ─── ABOUT PAGE ─────────────────────────────────────────────────────────
// Each section has `display` — set it to false to hide that section.
// To add another job / school / skill, copy one { ... } block and paste it below.
const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false, // set to true and add your booking link (e.g. cal.com/you) to show a "Schedule a call" button
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      // EDIT ME — a paragraph about who you are
      <>
        I'm a passionate and driven student developer with a strong interest in game development,
        interactive experiences, and technology-driven solutions. I enjoy turning creative ideas into
        practical prototypes, combining technical skills with problem-solving to build experiences
        that are engaging, meaningful, and impactful.
        <br />
        <br />
        Through developing projects in Unity and taking part in game jams and hackathons, I've gained
        experience in prototyping gameplay, exploring creative mechanics, collaborating with others,
        and pitching. Beyond games, I'm interested in how technology, mathematics, and data-driven
        thinking can be applied to real-world challenges, and I'm always looking for opportunities to
        learn, contribute, and grow.
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      // ── copy this block for each job / internship / CCA role ──
      {
        company: "Dear.AI (Virality Media)",
        timeframe: "Mar 2026 - May 2026",
        role: "Intern",
        achievements: [
          <>
            Produced and edited video content, including filming, post-production, and visual
            storytelling.
          </>,
          <>
            Used AI prompting techniques to generate and enhance AI-assisted images and videos for
            creative projects.
          </>,
          <>Developed websites and web-based applications across frontend and backend.</>,
          <>
            Built AI-powered applications, including chatbot solutions, by integrating AI into
            practical workflows and user experiences.
          </>,
          <>Explored and applied emerging AI tools to improve creative production.</>,
          <>
            See the projects on <a href="/work/dear-ai-internship">my internship page</a>.
          </>,
        ],
        images: [],
      },
      {
        company: "Nando's Singapore",
        timeframe: "Dec 2023 - Feb 2024",
        role: "Food Server",
        achievements: [
          <>
            Delivered food and beverages, making sure every order was accurately matched and served
            to the right table and customer.
          </>,
          <>Worked closely with the team to keep service smooth and customers happy.</>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Studies",
    institutions: [
      // ── copy this block for each school / course ──
      {
        name: "Nanyang Polytechnic",
        description: <>Diploma in Game Development and Technology · 2024 - 2027</>,
      },
      {
        name: "Mayflower Secondary School",
        description: <>2020 - 2023</>,
      },
    ],
  },
  awards: {
    display: true,
    title: "Awards & Hackathons",
    items: [
      // ── copy this block for each award / game jam / hackathon ──
      // href: link to the project page (optional) · highlight: a badge like "2nd Place" (optional)
      {
        name: "H2 GAMES x NYP Game Jam 2025",
        description: <>Game jam · Ah Ma, Remember or Not? · Oct 2025</>,
        href: "/work/ahma-remember-or-not",
        highlight: "2nd Place",
      },
      {
        name: "HacX! Hack for Public Safety 2025",
        description: <>Hackathon · SCDF firefighter gear · Sep 2025</>,
        href: "/work/hacx-hack-for-public-safety-2025",
      },
      {
        name: "SDG Open Hack 2025",
        description: <>Hackathon · Sustainable water cooling · Sep 2025</>,
        href: "/work/sdg-open-hack-2025",
      },
      {
        name: "Level Up! Now Hackathon 2026",
        description: <>Hackathon · Game pitch · Aug 2026</>,
        href: "/work/level-up-now-hackathon",
      },
      {
        name: "Anti-Drug Jam 2026",
        description: <>Game jam · One Choice · Sep 2026</>,
        href: "/work/anti-drug-jam-2026",
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical skills",
    skills: [
      // ── copy this block for each skill ──
      {
        title: "Game Development",
        description: (
          <>
            Prototyping gameplay and creative mechanics in Unity, from game jam ideas to playable
            builds, including VR games and online co-op multiplayer.
          </>
        ),
        tags: [
          { name: "Unity", icon: "unity" },
          { name: "C#", icon: "csharp" },
          { name: "C++", icon: "cplusplus" },
          { name: "Unity XR Interaction Toolkit (VR)" },
          { name: "FishNet (multiplayer)" },
        ],
        images: [],
      },
      {
        title: "Web & AI Applications",
        description: (
          <>Building websites, web apps and AI-powered tools such as chatbots, frontend to backend.</>
        ),
        tags: [
          { name: "JavaScript", icon: "javascript" },
          { name: "Next.js", icon: "nextjs" },
        ],
        images: [],
      },
      {
        title: "Video Production",
        description: (
          <>Filming, editing and post-production, including AI-assisted images and video.</>
        ),
        tags: [],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about things I learn and build", // EDIT ME
  description: `Read what ${person.name} has been up to recently`,
  // New post:  npm run new:post "My Post Title"   (creates a file in src/app/blog/posts)
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // New project:  npm run new:project "My Project"   (creates a file in src/app/work/projects)
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Placeholder images — put your own in public/images/gallery and list them here
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

// Public copy of the resume (no phone number)
const resume = "/resume/Jovan-Yeo-Kaisheng-Resume.pdf";

export { person, social, newsletter, home, about, blog, work, gallery, resume };
