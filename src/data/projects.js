import vibesoul from "../assets/vibesoul.webp";
import shopease from "../assets/shopease.webp";
import rewiredcv from "../assets/rewiredcv.webp";

const projects = [
  {
    id: "shopease",
    title: "ShopEase",
    meta: "E-Commerce · Full-Stack",
    description:
      "A full-stack e-commerce application with user authentication, product management, shopping cart functionality, and a responsive interface. Built with React, Node.js, Express, and PostgreSQL.",
    image: shopease,
    tech: ["React", "Node.js", "Express.js", "PostgreSQL", "Prisma"],
    github: "https://github.com/KAINNIKHIL/shopease",
    live: "https://shoopease.vercel.app/",
    status: "Live",
    flow: [
      { title: "React UI", sub: "Catalog & Cart" },
      { title: "Express API", sub: "REST & Auth" },
      { title: "Prisma ORM", sub: "Schema & Queries" },
      { title: "PostgreSQL", sub: "Orders & Data" },
    ],
    architecture:
      "React frontend communicates with a Node.js and Express REST API using Prisma ORM over PostgreSQL for authentication, role-based access control, product management, cart items, and order tracking.",
    tradeoffs:
      "Using Prisma with PostgreSQL keeps schemas structured and queries type-safe across product and order relations, trading a thin ORM layer for simpler migrations and maintainable backend code.",
  },
  {
    id: "vibesoul",
    title: "VibeSoul",
    meta: "Social Platform · Community",
    description:
      "An MBTI-based social platform where users can create posts, share stories, like and comment, follow others, and interact with a personality-focused community.",
    image: vibesoul,
    tech: ["React", "JavaScript", "Appwrite", "Tailwind CSS"],
    github: "https://github.com/KAINNIKHIL/VibeSoul",
    live: "https://vibesoul.vercel.app",
    status: "Live",
    flow: [
      { title: "React UI", sub: "Feed & Stories" },
      { title: "Appwrite Auth", sub: "Sessions" },
      { title: "Database", sub: "Posts & Follows" },
      { title: "Storage", sub: "Media Assets" },
    ],
    architecture:
      "React and Tailwind CSS client backed by Appwrite for user authentication, post/story document collections, likes, comments, follow relationships, and media storage.",
    tradeoffs:
      "Choosing Appwrite as a backend-as-a-service sped up auth, database, and storage setup for community features, while coupling client data access to Appwrite's SDK structure.",
  },
  {
    id: "rewiredcv",
    title: "RewiredCV",
    meta: "AI Tool · Next.js",
    description:
      "An AI-powered resume reviewer that analyzes resumes, provides actionable feedback, highlights improvement areas, and helps users prepare resumes for job applications.",
    image: rewiredcv,
    tech: ["Next.js", "React", "Tailwind CSS", "Gemini API"],
    github: "https://github.com/KAINNIKHIL/ai-resume-reviewer",
    live: "https://rewiredcv.vercel.app",
    status: "Live",
    flow: [
      { title: "Resume Input", sub: "Client UI" },
      { title: "Next.js", sub: "App Route" },
      { title: "Gemini API", sub: "Analysis" },
      { title: "Feedback UI", sub: "Actionable Notes" },
    ],
    architecture:
      "Built with Next.js, React, and Tailwind CSS, sending resume content through the Gemini API to analyze strengths, highlight improvement areas, and return actionable job-prep feedback.",
    tradeoffs:
      "Delegating analysis to the Gemini API enables flexible, context-aware resume feedback without maintaining custom NLP models, while introducing external API latency and response variability.",
  },
];

export default projects;
