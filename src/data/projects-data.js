import {
  SiNextdotjs,
  SiReact,
  SiDotnet,
  SiPython,
  SiAwslambda,
  SiAzuredevops,
  SiCsharp,
  SiPostgresql,
  SiMysql,
  SiVuedotjs,
  SiTailwindcss,
  SiFirebase,
  SiFramer,
  SiRedux,
  SiMongodb,
  SiDjango,
  SiAngular,
  SiNodedotjs,
  SiExpress,
  SiSqlite,
  SiPhp,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiShadcnui,
  SiTypescript
} from "react-icons/si";
import { DiMysql } from "react-icons/di";

const toolIcons = {
  "Next.js": <SiNextdotjs />,
  React: <SiReact />,
  TailwindCSS: <SiTailwindcss />,
  Firebase: <SiFirebase />,
  "Framer Motion": <SiFramer />,
  Redux: <SiRedux />,
  MongoDB: <SiMongodb />,
  Express: <SiExpress />,
  "Node.js": <SiNodedotjs />,
  SQLite: <SiSqlite />,
  PHP: <SiPhp />,
  Dotnet: <SiDotnet />,
  Awslambda: <SiAwslambda />,
  JavaScript: <SiJavascript />,
  Azuredevops: <SiAzuredevops />,
  Django: <SiDjango />,
  Angular: <SiAngular />,
  MySQL: <DiMysql />,
  Mysql: <SiMysql />,
  Vue: <SiVuedotjs />,
  HTML: <SiHtml5 />,
  CSS: <SiCss3 />,
  Python: <SiPython />,
  ShadCNUI: <SiShadcnui />,
  PostgreSQL: <SiPostgresql />,
  Csharp: <SiCsharp />,
  TypeScript: <SiTypescript />
};

const projectslist = [
  {
    id: 8,
    name: "AI-Powered Crypto Analytics Dashboard",
    description: "A dashboard for analyzing cryptocurrency data using AI.",
    image: "/Projects-images/crypto-dashboard.PNG",
    tools: ["React", "Dotnet", "Azuredevops"],
    githubLink: "https://github.com/Yasin-V001/Crypto-Dashboard",
    liveLink: null,
  },
  {
    id: 7,
    name: "Enterprise E-Commerce Platform",
    description: "Build a full e-commerce system where customers can browse products, add items to cart, pay online, track orders, and leave reviews.",
    image: "/Projects-images/project (1).png",
    tools: ["Dotnet", "PostgreSQL", "React", "Docker"],
    githubLink: "https://github.com/Yasin-V001/HR-System",
    liveLink: null, // No live link for this one
  },
  {
    id: 6,
    name: "SaaS Project Management System",
    description: "Create a SaaS app where companies can manage projects, tasks, teams, comments, deadlines, files, and notifications. Each company has its own workspace and users.",
    image:
      "/Projects-images/project (2).PNG",
    tools: ["Dotnet","Next.js","Docker", "TailwindCSS"],
    githubLink: "https://github.com/Yasin-V001/nextjs-portfolio",
    liveLink: "https://adhiraj-saha-portfolio.vercel.app",
  },
  {
    id: 5,
    name: "Real-Time Chat and Collaboration App",
    description: "Build a real-time messaging platform where users can create teams, channels, private chats, share files, react to messages, and receive instant notifications.",
    image:
      "/Projects-images/project (3).png",
    tools: ["Dotnet", "PostgreSQL", "Azuredevops"],
    githubLink: "https://github.com/Yasin-V001/bhabna",
    liveLink: "https://bhabna-Yasin-V001-projects.vercel.app",
  },
  
  {
    id: 4,
    name: "Healthcare Appointment and Telemedicine System",
    description: "A healthcare portal showing doctors, appointment calendar, patient records, prescriptions, and video consultation screen.",
    image:
      "/Projects-images/project (5).png",
    tools: ["Dotnet","PostgreSQL", "Azuredevops","TailwindCSS"],
    githubLink: "https://github.com/Yasin-V001/MovieHub",
    liveLink: "https://movie-hub-wine-three.vercel.app",
  },
  {
    id: 3,
    name: "Cloud-Native Food Delivery Microservices App",
    description: "Build a food delivery system using microservices. Customers place orders, restaurants accept them, drivers update delivery status, and admins monitor operations.",
    image:
      "/Projects-images/project (6).png",
    tools: [
      "Dotnet",
      "TailwindCSS",
      "Express",
      "Node.js",
      "PostgreSQL",
      "Firebase",
    ],
    githubLink: "https://github.com/Yasin-V001/helpify",
    liveLink: null, // No live link for this one
  },
  {
    id: 2,
    name: "AI-Powered Resume Analyzer and Job Matching Platform",
    description: "An application that uses AI to analyze resumes and match them with suitable job opportunities.",
    image:
      "/Projects-images/project (8).png",
    tools: ["Dotnet", "PostgreSQL", "Azuredevops"],
    githubLink: "https://github.com/Yasin-V001/Resume-Analyzer",
    liveLink: "https://adhiraj.pythonanywhere.com",
  },
  
  {
    id: 1,
    name: "Online Banking/FinTech Dashboard",
    description: "A dashboard for an online banking system showing account balances, transactions, transfers, bill payments, and financial insights.",
    image:
      "/Projects-images/project (4).png",
    tools: ["Dotnet", "PostgreSQL", "Azuredevops"],
    githubLink: "https://github.com/Yasin-V001/WoofBot",
    liveLink: null, // No live link for this one
  },
  
];

export { projectslist, toolIcons };
