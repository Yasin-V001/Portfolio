"use client";

import { ExperienceCard } from "@/components/ui/experience-card";
import experienceData from "@/data/experience-data";
import { Playpen_Sans, Comfortaa } from "next/font/google";
const body = Comfortaa({ subsets: ["latin"], weight: "400" });
const heading = Playpen_Sans({ subsets: ["latin"], weight: "400" });

export function Experience() {
  return (
    <div
      id="experience"
      className="relative z-10 text-white px-8 lg:px-28 py-10 lg:pt-12 flex flex-col items-center"
    >
      <h1 className={`${heading.className} text-4xl font-bold text-center mb-20`}>
        Experience
      </h1>

      {/* Timeline Container */}
      <div className={`w-full max-w-5xl relative ${body.className}`}>
        {/* Vertical Line */}
        <div className="absolute left-6 md:left-12 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-blue-500/50 to-transparent"></div>

        {/* Experience Cards in Timeline */}
        <div className="space-y-8 md:space-y-12">
          {experienceData.map((experience, index) => (
            <div key={index} className="relative pl-20 md:pl-32">
              {/* Timeline Node */}
              <div className="absolute left-0 md:left-6 -translate-x-2 md:-translate-x-2 top-4 w-5 h-5 bg-blue-500 rounded-full border-4 border-slate-950 z-20"></div>

              {/* Experience Card */}
              <div className="scale-100 md:scale-100">
                <ExperienceCard experience={experience} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
