import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaDocker,
  FaAws,
  FaJava,
  FaGitAlt,
  FaLinux,
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaEnvelope,
  FaCode,
  FaServer,
  FaCloud,
  FaTools,
} from "react-icons/fa";
import {
  SiMongodb,
  SiPostgresql,
  SiTensorflow,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiFigma,
} from "react-icons/si";

// -----------------------------------------------------------------------
// All content is placeholder — realistic in shape and tone so the site
// reads as a finished, professional portfolio, but every name/number/quote
// here is meant to be replaced with the real thing. This file is the only
// place that needs editing to make the site "yours" — every
// component/section reads from here rather than hardcoding copy.
// -----------------------------------------------------------------------

export const profile = {
  // Main display name (what people search for), plus the full name shown under it.
  name: "Prem Khatri",
  fullName: "Prem Bahadur Khatri",
  alsoKnownAs: "Sahil Khatri",
  logo: "/logoss.png",
  roles: ["Full-Stack Developer", "Backend-Focused Engineer", "Problem Solver"],
  tagline: "I build fast, reliable web applications from database to interface.",
  // Short line for the hero; the longer bio below is used in About.
  intro: "Full-stack developer from Pokhara building fast, reliable web apps — React on the front, Node.js and Express on the back, with clean APIs, secure auth and code that's easy to maintain.",
  // About section text, one string per paragraph.
  bio: [
    "I'm a full-stack developer who enjoys building applications from the ground up — from designing data models and developing backend logic to crafting polished, responsive user interfaces. I primarily work with React on the front end and Node.js/Express on the back end, bringing both sides together to create applications that are functional, scalable, and easy to use.",
    "I care about more than just making things work. I enjoy designing clean and well-structured APIs, implementing secure authentication, managing databases, and writing maintainable code that other developers can easily understand and build upon. I believe a great application isn't just about what users see on the screen, but also about the thoughtful engineering happening behind it.",
    "Through working on projects across different domains, I've gained experience turning ideas into practical digital products, solving real-world problems, and continuously learning new technologies. I'm always exploring better ways to build, improve my skills, and create meaningful experiences through code.",
  ],
  location: "Pokhara,Nepal",
  email: "sahilkhatrii750@gmail.com",
  phone: "+977 9827169125",
  // Digits only, country code first, no "+" or spaces — used to build the wa.me link.
  whatsapp: "9779827169125",
  photo: "/prem-portrait.webp",
  hours: "24/7 — I respond to every message personally",

  availability: "Open to freelance & full-time opportunities",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d533.3607581706094!2d84.02150931258622!3d28.205470759544855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399597007eef8cbf%3A0xc979e46a6e0c2aa1!2sSahil's%20House!5e0!3m2!1sen!2snp!4v1788688199824!5m2!1sen!2snp",
  mapLinkUrl: "https://www.google.com/maps?q=28.205470759544855,84.02150931258622",
  socials: [
    { label: "GitHub", href: "https://github.com/PrembahadurKhatri", icon: FaGithub, color: "#24292f" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/saahill-khatri-7499093a8?utm_source=share_via&utm_content=profile&utm_medium=member_android", icon: FaLinkedin, color: "#0A66C2" },
    { label: "Facebook", href: "https://www.facebook.com/saahill.khatri14/", icon: FaFacebook, color: "#1877F2" },
    {
      label: "Instagram",
      href: "https://www.instagram.com/saahill.khatri_/",
      icon: FaInstagram,
      color: "#DD2A7B",
      gradient: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
    },
    { label: "Email", href: "mailto:sahilkhatrii750@gmail.com", icon: FaEnvelope, color: "#EA4335" },
  ],
};

// Experience and project counts grow on their own each new year:
// +1 year of experience (counted from 2023) and +5 projects (10 in 2026).
const CURRENT_YEAR = new Date().getFullYear();
const YEARS_OF_EXPERIENCE = Math.max(3, CURRENT_YEAR - 2023);
const PROJECTS_DELIVERED = Math.max(10, 10 + (CURRENT_YEAR - 2026) * 5);

export const stats = [
  { label: "Years of Experience", value: YEARS_OF_EXPERIENCE, suffix: "+" },
  { label: "Projects Delivered", value: PROJECTS_DELIVERED, suffix: "+" },
  { label: "Technologies Used", value: 25, suffix: "+" },
  { label: "Client Satisfaction", value: 98, suffix: "%" },
];

// `color` is each tool's own brand color (shown on its chip icon, see
// Skills.jsx) instead of a single uniform accent tint on every icon —
// truly monochrome brand marks (Next.js, Express, Linux) get a neutral
// gray instead of forcing a fake brand hue, so they still read cleanly in
// both the light and dark palette.
export const skillGroups = [
  {
    category: "Frontend",
    icon: FaCode,
    description: "Building responsive and interactive user interfaces with modern frameworks and libraries.",
    items: [
      { name: "React", icon: FaReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#71717A" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
    ],
  },
  {
    category: "Backend",
    icon: FaServer,
    description: "Building secure and scalable server-side applications and APIs.",
    items: [
      { name: "Node.js", icon: FaNodeJs, color: "#339933" },
      { name: "Express", icon: SiExpress, color: "#71717A" },
      { name: "Python", icon: FaPython, color: "#3776AB" },
      { name: "Java", icon: FaJava, color: "#ED8B00" },
    ],
  },
  {
    category: "Data & Infrastructure",
    icon: FaCloud,
    description: "Managing data, deployment and cloud infrastructure for reliable and scalable systems.",
    items: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
      { name: "Docker", icon: FaDocker, color: "#2496ED" },
      { name: "AWS", icon: FaAws, color: "#FF9900" },
    ],
  },
  {
    category: "Tools & Other",
    icon: FaTools,
    description: "Essential tools and technologies I use to build, collaborate and stay productive.",
    items: [
      { name: "Git", icon: FaGitAlt, color: "#F05032" },
      { name: "Linux", icon: FaLinux, color: "#71717A" },
      { name: "Figma", icon: SiFigma, color: "#A259FF" },
      { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
    ],
  },
];

export const education = [

  {
    period: "2021-2022",
    degree: "Higher Secondary Education, Science",
    institution: "Prativa Secondary School",
    description:
      "Physics, chemistry, and mathematics — the last of which turned out to be the most useful thing for a career that's mostly logic puzzles.",
  },
    {
    period: "2023 — ongoing",
    degree: "Bachelor in Computer Science and Information Technology(BSc.CSIT)",
    institution: "Tribhuvan University",
    description:
      "Coursework centered on data structures, algorithms, database systems, and distributed systems, alongside a final-year project on applied machine learning.",
  },
];

export const experience = [
  {
    period: "2025 — Present",
    role: "Full-Stack Developer",
    company: "Asva Innovation Lab",
    companyUrl: "https://asva.com.np/",
    current: true,
    location: "Pokhara, Nepal",
    description:
      "Building custom web platforms for clients at a Pokhara software studio — from data model and APIs to the finished interface. Shipped products such as Tuition Teacher Pokhara: tutor registration, an admin panel with hiring and revenue tracking, and signed service agreements.",
    highlights: ["Client web apps end to end", "Admin dashboards & reporting", "Auth, uploads & e-signatures"],
    tags: ["Next.js", "React", "Node.js", "MongoDB", "TypeScript"],
  },
  {
    period: "2023 — 2025",
    role: "Full-Stack Developer",
    company: "Product Studio",
    description:
      "Owned the frontend architecture for three shipped SaaS products, and built the shared component library still used across the studio's client work today.",
    tags: ["TypeScript", "Next.js", "PostgreSQL", "Design Systems"],
  },
  {
    period: "2021 — 2023",
    role: "Frontend Developer",
    company: "Early-Stage Startup",
    description:
      "First engineering hire. Built the product from a Figma file to a live app used by real customers, and set up the CI/CD pipeline the team still relies on.",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
  },
];

export const projects = [
  {
    id: "khuma-aryal-foundation",
    title: "Khuma Aryal Foundation",
     tagline: "Official website for the Khuma Aryal Foundation",
  description:
    "A modern, responsive website developed for the Khuma Aryal Foundation. The platform showcases the foundation's mission, ongoing initiatives, events, donation information, and organizational updates with an intuitive content management system and optimized user experience.",
    image: "/khumalogo.jpg",
    tags: ["React", "Node.js", "MongoDB", "Tailwind","Express","TypeScript","JavaScript"],
    github: "https://github.com/PrembahadurKhatri/khuma-aryal-foundation-project",
    live: "https://khumaaryalfoundation.org.np/",
    featured: true,
  },
  {
    id: "khilung-kalika-construction",
    title: "Khilung Kalika Construction",
    tagline: "Official website for Khilung Kalika Construction",
    description:
      "A modern, responsive website developed for Khilung Kalika Construction. The platform showcases the company's services, projects, and contact information with an intuitive content management system and optimized user experience.",
    image: "/khilunglogo.jpg",
    tags: ["Node.js", "TypeScript", "MongoDB", "Express","tailwind","React","JavaScript"],
    github: "https://github.com/PrembahadurKhatri/Khuling-project",
    live: "https://khuling-project-k2te.vercel.app/",
  },
  {
    id: "sanjeevani-group-of-companies",
    title: "Sanjeevani Group of Companies",
    tagline: "Official website for a group of 18+ companies",
    description:
      "The official website of Sanjeevani Group, bringing together 18–19 companies under one umbrella. Each company gets its own presence alongside group-wide information, news and contact details, backed by a database-driven admin with secure authentication.",
    image: "/sanjeevani.png",
    tags: ["Next.js", "React", "Prisma", "PostgreSQL", "Zod", "TypeScript"],
    github: "https://github.com/PrembahadurKhatri/Sanjeevani-Group-of-Companies",
    live: "https://sanjeevani-group-of-companies.vercel.app",
  },
  {
    id: "tuition-teacher-pokhara",
    title: "Tuition Teacher Pokhara",
    tagline: "Connecting home tutors with students across Pokhara",
    description:
      "A tuition agency platform for Pokhara. Tutors register once with their subjects, availability and CV, and families find qualified teachers for home tuition. A secure admin dashboard manages tutor applications, hires and demo classes, notes, and revenue reports with exports.",
    image: "/tuition.png",
    tags: ["Next.js", "React", "MongoDB", "TypeScript", "Tailwind", "Cloudinary"],
    github: "https://github.com/PrembahadurKhatri/tuition-teacher-pokhara",
    live: "https://tuition-teacher-pokhara.vercel.app/",
  },
  {
    id: "Made-in-Nepal",
    title: "Made in Nepal",
    tagline: "E-commerce platform for Nepali artisans",
    description:
      "A responsive web platform designed to showcase and promote authentic Nepali products. The website features product browsing, category-based filtering, secure user authentication, shopping cart functionality, and a clean, user-friendly interface that highlights local craftsmanship while providing a seamless online shopping experience.",
    image: "/mdeinnepal.png",
    tags: ["Next.js", "MongoDB", "React","TypeScript","JavaScript", "Tailwind"],
    github: "https://github.com/PrembahadurKhatri/madeinnepal",
    live: "https://madeinnepal-khkk.vercel.app/",
  },
  {
    id: "the-arena",
    title: "The Arena (Ongoing)",
    tagline: "Sports community platform — teams, tournaments & grounds",
    description:
      "A full-stack sports community platform covering 10 sports. Players form teams, organize and compete in single-elimination tournaments with live brackets, book grounds by the hour, and climb per-sport leaderboards. Includes a real, server-enforced premium membership tier with a test-mode payment flow.",
    image: "/thearenalogo.png",
    tags: ["React", "Node.js", "MongoDB", "Express", "TypeScript", "Tailwind"],
    github: "https://github.com/PrembahadurKhatri/TheArena",
    live: "https://the-arena-eosin.vercel.app/",
  },
  {
    id: "wedding-invitation",
    title: "Digital Wedding Invitation",
    tagline: "Animated online wedding invitation",
    description:
      "A digital wedding invitation built as an elegant, mobile-first web experience. Guests open a personal invitation with the couple's story, event schedule, venue details and directions — shareable with a single link instead of a printed card.",
    image: "/wedding.png",
    tags: ["Next.js", "React", "JavaScript", "CSS"],
    // Two live designs of the invitation.
    lives: [
      { label: "Live Site 1", url: "https://wedding-demo-door.vercel.app/" },
      { label: "Live Site 2", url: "https://wedding-desing1.vercel.app/" },
    ],
  },
];
