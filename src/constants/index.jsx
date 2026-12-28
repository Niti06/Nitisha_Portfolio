
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { RiReactjsLine } from "react-icons/ri";
import { TbBrandNextjs } from "react-icons/tb";
import { SiMongodb, SiCplusplus, SiJavascript, SiMysql } from "react-icons/si";
import { FaNodeJs, FaPython } from "react-icons/fa";
import { BiLogoPostgresql } from "react-icons/bi";
import { VscGraph } from "react-icons/vsc";


import user1 from "../assets/profile-pictures/user1.jpg";

export const NAVIGATION_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#award" },
  { label: "Certifications", href: "#certifications" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const PROFILE = {
  name: "Nitisha Gaurh",
  info: "Computer Science Student | Full-Stack Developer | Data Analytics Enthusiast",
};

export const ABOUT = {
  text1:
    "I build responsive web applications and practical software solutions.",
  text2:
    "I'm Nitisha Gaurh, a Computer Science student at Vellore Institute of Technology, Bhopal. My technical skills include C++, Python, JavaScript, SQL, React.js, Node.js, Express.js, MongoDB, and MySQL. I enjoy solving problems, building full-stack applications, designing REST APIs, and creating interactive data visualizations.",
  text3:
    "Through projects such as Tomato, GitDocs, and Personal Finance Tracker, I've explored payment integration, authentication, AI-powered documentation, and data visualization. As a Web Developer at Vyraine, I have worked on responsive web experiences, Supabase integration, secure CRUD operations, and real-time data synchronization. I aim to build reliable, scalable, and user-focused software products.",
};

export const PROJECTS = [
  {
    title: "Foodolio — Food Delivery Application",
    subtitle:
      "A full-stack food delivery platform with customer-facing, backend and admin applications.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    repoName: "Foodolio",
    url: "https://github.com/Niti06/Foodolio",
    live: "https://foodolio.vercel.app",
  },
  {
    title: "GitDocs — AI Documentation Generator",
    subtitle:
      "AI-powered application that converts GitHub repositories into structured technical documentation using NLP and AST parsing.",
    technologies: ["Python", "Flask", "Next.js", "NLP"],
    repoName: "GIT-DOCS-",
    url: "https://github.com/Niti06/GIT-DOCS-",
    live: "https://git-docs-s64v.vercel.app",
  },
  {
    title: "Personal Finance Tracker",
    subtitle:
      "A personal finance management application for tracking income, monitoring expenses and visualizing financial information.",
    technologies: ["React.js", "Node.js", "MongoDB", "Chart.js"],
    repoName: "Finance-Tracker",
    url: "https://github.com/Niti06/Finance-Tracker",
    live: "https://finance-tracker-seven-blue.vercel.app",
  },
  {
    title: "Visual Product Matcher",
    subtitle:
      "AI-powered visual search application that identifies similar products using uploaded images, similarity matching and advanced filters.",
    technologies: ["React.js", "Express.js", "MongoDB", "Hugging Face"],
    repoName: "Visual-Product-Matcher",
    url: "https://github.com/Niti06/Visual-Product-Matcher",
  },
  {
    title: "SaaS User Activation & Retention Analytics",
    subtitle:
      "Product analytics case study analyzing onboarding funnels, user activation, cohort retention and customer segmentation.",
    technologies: ["SQL", "Excel", "Product Analytics"],
    repoName: "SaaS-Product-Activation-and-User-Retention-Analytics-",
    url: "https://github.com/Niti06/SaaS-Product-Activation-and-User-Retention-Analytics-",
  },
  {
    title: "Sales Category Performance Analysis",
    subtitle:
      "Retail sales analytics project exploring customer behavior, product performance and business insights through interactive dashboards.",
    technologies: ["Python", "SQL", "Excel", "Power BI"],
    repoName: "Sales-Category-Performance-Analysis",
    url: "https://github.com/Niti06/Sales-Category-Performance-Analysis",
  },
  {
    title: "BFHL REST API",
    subtitle:
      "REST API that processes and categorizes input data with validation, calculations and structured JSON responses.",
    technologies: ["Node.js", "Express.js", "REST API", "Vercel"],
    repoName: "bhfl-api",
    url: "https://github.com/Niti06/bhfl-api",
  },
  {
    title: "Ethnus MERN",
    subtitle:
      "A collection of exercises and development tasks completed during the MERN full-stack training program.",
    technologies: ["HTML", "CSS", "JavaScript", "MERN"],
    repoName: "Ethnus_Mern",
    url: "https://github.com/Niti06/Ethnus_Mern",
  },
  {
    title: "Personal Portfolio Website",
    subtitle:
      "A responsive developer portfolio showcasing professional experience, projects, technical skills and achievements.",
    technologies: ["React.js", "Vite", "Tailwind CSS", "Framer Motion"],
    repoName: "Nitisha_Portfolio",
    url: "https://github.com/Niti06/Nitisha_Portfolio",
  },
];

export const SKILLS = [
  {
    icon: <SiCplusplus className="text-4xl lg:text-6xl text-white" />,
    name: "C++",
    experience: "Practical experience",
  },
  {
    icon: <FaPython className="text-4xl lg:text-6xl text-yellow-400" />,
    name: "Python",
    experience: "Practical experience",
  },
  {
    icon: <SiJavascript className="text-4xl lg:text-6xl text-yellow-300" />,
    name: "JavaScript",
    experience: "Practical experience",
  },
  {
    icon: <RiReactjsLine className="text-4xl lg:text-6xl text-cyan-400" />,
    name: "React.js",
    experience: "Practical experience",
  },
  {
    icon: <FaNodeJs className="text-4xl lg:text-6xl text-green-500" />,
    name: "Node.js & Express.js",
    experience: "Practical experience",
  },
  {
    icon: <SiMongodb className="text-4xl lg:text-6xl text-green-600" />,
    name: "MongoDB",
    experience: "Practical experience",
  },
  {
    icon: <BiLogoPostgresql className="text-4xl lg:text-6xl text-sky-500" />,
    name: "SQL",
    experience: "Practical experience",
  },
  {
    icon: <SiMysql className="text-4xl lg:text-6xl text-blue-400" />,
    name: "MySQL",
    experience: "Practical experience",
  },
  {
    icon: <TbBrandNextjs className="text-4xl lg:text-6xl text-white" />,
    name: "Next.js",
    experience: "Practical experience",
  },
  {
    icon: <VscGraph className="text-4xl lg:text-6xl text-blue-400" />,
    name: "Chart.js & D3.js",
    experience: "Practical experience",
  },
  // {
  //   icon: <SiMicrosoftpowerbi className="text-4xl lg:text-6xl text-yellow-400" />,
  //   name: "Power BI",
  //   experience: "Business Intelligence",
  // },
  {
    icon: <SiJavascript className="text-4xl lg:text-6xl text-green-400" />,
    name: "Microsoft Excel",
    experience: "Practical experience",
  },
];

export const ACHIEVEMENT = {
  title: "VIT Bhopal — Summer of CodeFest",
  award: "Top 5 Finalist",
  description:
    "Placed among the top 5 finalists out of 200+ teams at VIT Bhopal's Summer of CodeFest, delivering a full-stack solution within a 48-hour deadline as part of a collaborative team.",
};

export const TESTIMONIALS = [
  {
    name: "Vyraine",
    title: "Web Developer Experience",
    quote:
      "Developed and deployed a responsive web platform using React.js, JavaScript, HTML5, and CSS3, integrating Supabase and PostgreSQL for secure CRUD operations, structured data management, and real-time synchronization.",
    image: user1,
  },
];

export const SOCIAL_MEDIA_LINKS = [
  {
    href: "https://github.com/Niti06",
    icon: <FaGithub fontSize={25} className="hover:opacity-80" />,
  },
  {
    href: "https://www.linkedin.com/in/nitisha-gaurh-3a6b33251/",
    icon: <FaLinkedin fontSize={25} className="hover:opacity-80" />,
  },
];
