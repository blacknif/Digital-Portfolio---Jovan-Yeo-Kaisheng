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
  role: "Developer", // EDIT ME — e.g. "Software Engineering Student"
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
  headline: <>Hi, I'm {person.firstName}. I build things.</>, // EDIT ME — your big one-liner
  featured: {
    display: true, // set to false to hide the "Featured work" badge
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">My First Project</strong>{" "}
        {/* EDIT ME — name of the project you want to feature */}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/my-first-project", // EDIT ME — /work/<project-file-name>
  },
  subline: (
    // EDIT ME — a short intro under the headline
    <>
      I'm {person.firstName}, a {person.role.toLowerCase()} based in Singapore. I enjoy turning ideas
      into <br /> useful, well-crafted software.
    </>
  ),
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
        Write a few sentences about yourself here: what you study or work on, what you're passionate
        about, and what kind of opportunities you're looking for.
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      // ── copy this block for each job / internship / CCA role ──
      {
        company: "Company Name", // EDIT ME
        timeframe: "2025 - Present", // EDIT ME
        role: "Your Role", // EDIT ME
        achievements: [
          <>Something you achieved or were responsible for. Numbers make it stronger.</>,
          <>Another achievement.</>,
        ],
        images: [
          // optional: add images like
          // { src: "/images/projects/project-01/cover-01.jpg", alt: "Description", width: 16, height: 9 },
        ],
      },
    ],
  },
  studies: {
    display: true,
    title: "Studies",
    institutions: [
      // ── copy this block for each school / course ──
      {
        name: "School / University Name", // EDIT ME
        description: <>Course of study, years, notable achievements.</>,
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical skills",
    skills: [
      // ── copy this block for each skill ──
      {
        title: "JavaScript / TypeScript", // EDIT ME
        description: <>What you can do with it.</>,
        tags: [
          { name: "JavaScript", icon: "javascript" },
          { name: "Next.js", icon: "nextjs" },
        ],
        images: [],
      },
      {
        title: "Design", // EDIT ME
        description: <>What you can do with it.</>,
        tags: [{ name: "Figma", icon: "figma" }],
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

export { person, social, newsletter, home, about, blog, work, gallery };
