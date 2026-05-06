"use client";

import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
// import IconCloud from "@/components/magicui/icon-cloud";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { Playpen_Sans, Comfortaa } from "next/font/google";

import {
   SiNextdotjs,
  SiReact,
  SiDotnet,
  SiPython,
  SiAwslambda,
  SiAzuredevops,
  SiCsharp,
  SiMysql,
  SiVuedotjs,
  SiDjango,
  SiMongodb,
  SiTailwindcss,
  SiGit,
  SiGithub,
  SiLinux,
  SiPostgresql,
  SiDrizzle,
  SiExpress,
} from "react-icons/si";

// Import the fonts using next/font/google
const intro = Comfortaa({
  subsets: ["latin"],
  weight: "400",
});
const heading = Playpen_Sans({
  subsets: ["latin"],
  weight: "400",
});

const About = () => {
  // const slugs = [
  //   "typescript",
  //   "javascript",
  //   "dart",
  //   "java",
  //   "react",
  //   "flutter",
  //   "android",
  //   "html5",
  //   "css3",
  //   "nodedotjs",
  //   "express",
  //   "nextdotjs",
  //   "prisma",
  //   "amazonaws",
  //   "postgresql",
  //   "firebase",
  //   "nginx",
  //   "vercel",
  //   "testinglibrary",
  //   "jest",
  //   "cypress",
  //   "docker",
  //   "git",
  //   "jira",
  //   "github",
  //   "gitlab",
  //   "visualstudiocode",
  //   "androidstudio",
  //   "sonarqube",
  //   "figma",
  //  SiNextdotjs,
  // SiReact,
  // SiDotnet,
  // SiPython,
  // SiAwslambda,
  // SiAzuredevops,
  // SiCsharp,
  // SiPostgresql,
  // SiMysql,
  // SiVuedotjs,
  // SiTailwindcss,
  // SiFirebase,
  // SiFramer,
  // SiRedux,
  // SiMongodb,
  // SiDjango,
  // SiAngular,
  // SiNodedotjs,
  // SiExpress,
  // SiSqlite,
  // SiPhp,
  // SiHtml5,
  // SiCss3,
  // SiJavascript,
  // SiShadcnui,
  // SiTypescript
  // ];

  const introText = `Highly experienced Senior .Net Engineer with 6+ years of delivering high-performance enterprise applications, cloud-integrated systems, and AI-assisted software solutions. Expertise in full-stack development, C#/.NET architecture, database management, cloud deployment, and AI/ML integration. 
  Proven ability to lead complex projects from requirements analysis to production deployment, optimizing system performance, scalability, and reliability. Known for bridging technical innovation with business outcomes and mentoring teams to deliver maintainable, high-quality code. `;

  const skills = [
    {
      id: 1,
      name: "Dotnet",
      icon: <SiDotnet size={40} className="text-[#61dafb]" />,
    },
    {
      id: 2,
      name: "React",
      icon: <SiReact size={40} className="text-[#61dafb]" />,
    },
    {
      id: 3,
      name: "AWS Lambda",
      icon: <SiAwslambda size={40} className="text-[#61dafb]" />,
    },
    {
      id: 4,
      name: "Azure DevOps",
      icon: <SiAzuredevops size={40} className="text-[#61dafb]" />,
    },
    {
      id: 5,
      name: "C#",
      icon: <SiCsharp size={40} className="text-[#61dafb]" />,
    },
    {
      id: 6,
      name: "Vue.js",
      icon: <SiVuedotjs size={40} className="text-[#61dafb]" />,
    },
    {
      id: 7,
      name: "TailwindCSS",
      icon: <SiTailwindcss size={40} className="text-[#38b2ac]" />,
    },
    {
      id: 8,
      name: "Next.js",
      icon: <SiNextdotjs size={40} className="text-[#dfdfdf]" />,
    },
    {
      id: 9,
      name: "Python",
      icon: <SiPython size={40} className="text-[#306998]" />,
    },
    {
      id: 10,
      name: "Django",
      icon: <SiDjango size={40} className="text-[#226149]" />,
    },
    {
      id: 11,
      name: "Express.js",
      icon: <SiExpress size={40} className="text-[#ffffff]" />,
    },
    {
      id: 12,
      name: "Drizzle",
      icon: <SiDrizzle scale={40} className="text-[#f68d2e]" />,
    },
    {
      id: 13,
      name: "PostgreSQL",
      icon: <SiPostgresql size={40} className="text-[#458dc9]" />,
    },
    {
      id: 14,
      name: "MySQL",
      icon: <SiMysql size={40} className="text-[#00758f]" />,
    },
    {
      id: 15,
      name: "MongoDB",
      icon: <SiMongodb size={40} className="text-[#47a248]" />,
    },
    {
      id: 16,
      name: "Git",
      icon: <SiGit size={40} className="text-[#f05032]" />,
    },
    {
      id: 17,
      name: "GitHub",
      icon: <SiGithub size={40} className="text-[#dfdfdf]" />,
    },
    {
      id: 18,
      name: "Linux",
      icon: <SiLinux size={40} className="text-[#ca9c10]" />,
    },
  ];

  return (
    <div
      id="about"
      className="relative z-10 text-white px-8 lg:px-16 py-10 lg:pt-12 flex flex-col items-center"
    >
      {/* Heading */}
      <h1
        className={`${heading.className} text-4xl font-bold text-center pb-6`}
      >
        About Me
      </h1>

      <div className="flex flex-col lg:flex-row items-center justify-evenly w-full">
        {/* Left Side - Icon Cloud */}
        {/* <div className="flex-shrink-0 mb-6 lg:mb-0 flex items-center justify-center">
          <div className="h-48 w-48 sm:h-60 sm:w-60 lg:h-80 lg:w-80">
            <IconCloud iconSlugs={slugs} />
          </div>
        </div> */}

        {/* Right Side - Introduction Text and Skills */}
        {/* <div className="text-center lg:text-justify lg:w-2/3 mt-4 lg:mt-0 p-4 lg:p-6 lg:pl-24"> */}
        <div className="text-center lg:text-justify lg:w-2/3 mt-4 lg:mt-0 p-4 lg:p-6">
          {/* TextGenerateEffect */}
          <TextGenerateEffect
            words={introText}
            filter={false}
            textSize="text-sm md:text-base"
            className={`${intro.className}`}
          />

          {/* Skills Section */}
          <div className="mt-12">
            <h2
              className={`${heading.className} text-lg font-semibold text-center pb-4`}
            >
              My Skills
            </h2>
            <div
              className={`${intro.className} flex flex-wrap gap-x-3 md:gap-x-6  gap-y-4 mt-2 items-center text-center justify-center w-full`}
            >
              <AnimatedTooltip items={skills} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
