import type { SkillGroup } from "@/types";

/* -------------------------------------------------------------------------- */
/*  SKILLS & TOOLS — add, remove or reorder freely.                            */
/* -------------------------------------------------------------------------- */

export const skillGroups: SkillGroup[] = [
  {
    title: "Content Creation",
    skills: ["Short-form video editing", "Photography", "Visual storytelling", "Copywriting", "Content development"],
  },
  {
    title: "Digital Marketing",
    skills: ["Social media strategy", "Content calendars", "Brand development", "Audience research", "Campaign planning", "Community engagement"],
  },
  {
    title: "Creative Design",
    skills: ["Graphic design", "UI/UX design", "Visual identity", "Typography", "Motion graphics"],
  },
  {
    title: "Analytics & Technology",
    skills: ["Marketing analytics", "Data visualization", "Performance reporting", "Web development", "Consumer insights"],
  },
];

// ✏️ Remove any tool you don't use.
export const tools: string[] = [
  "Figma",
  "Canva",
  "CapCut",
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Adobe Premiere Pro",
  "Adobe After Effects",
  "Lightroom",
  "Meta Business Suite",
  "Google Analytics",
  "Microsoft Excel",
  "Power BI",
  "Notion",
];
