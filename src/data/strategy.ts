import type { DashboardSeries, StrategyBlock } from "@/types";

/* -------------------------------------------------------------------------- */
/*  STRATEGY ("Beyond the Visuals")                                            */
/*  ⚠️  Dashboard numbers are ILLUSTRATIVE PLACEHOLDERS. Replace them with     */
/*      real data from your own projects, or keep the "illustrative" label.   */
/* -------------------------------------------------------------------------- */

export const strategyBlocks: StrategyBlock[] = [
  {
    number: "A",
    title: "Social Media Strategy",
    summary: "Understanding who we're talking to before deciding what to say.",
    points: ["Target audience research", "Content pillars", "Brand positioning", "Platform strategy"],
  },
  {
    number: "B",
    title: "Content Planning",
    summary: "Turning ideas into a consistent, sustainable publishing rhythm.",
    points: ["Monthly content calendar", "Campaign timelines", "Publishing schedules", "Content distribution"],
  },
  {
    number: "C",
    title: "Marketing Analytics",
    summary: "Reading the numbers to learn what resonates — and why.",
    points: ["Engagement analysis", "Audience growth", "Campaign performance", "Data visualization"],
  },
  {
    number: "D",
    title: "Digital Growth",
    summary: "Testing, measuring and iterating towards better outcomes.",
    points: ["Competitor research", "Conversion optimization", "SEO fundamentals", "Marketing experiments"],
  },
];

export const dashboard: DashboardSeries[] = [
  { id: "reach", label: "Reach", value: "48.2K", change: "+12%", type: "line", data: [12, 18, 15, 24, 28, 26, 34, 41, 38, 46, 52, 58] },
  { id: "engagement", label: "Engagement rate", value: "5.4%", change: "+0.8pt", type: "bar", data: [3.1, 3.8, 4.2, 3.6, 4.8, 5.1, 4.4, 5.6, 5.2, 5.9, 5.4, 6.1] },
  { id: "followers", label: "Follower growth", value: "+1,240", change: "+18%", type: "line", data: [100, 160, 210, 290, 340, 420, 510, 640, 780, 900, 1080, 1240] },
  { id: "views", label: "Video views", value: "126K", change: "+24%", type: "bar", data: [6, 9, 14, 11, 18, 22, 17, 26, 31, 28, 35, 42] },
  { id: "ctr", label: "Click-through rate", value: "2.1%", change: "+0.3pt", type: "line", data: [1.2, 1.4, 1.3, 1.6, 1.5, 1.8, 1.7, 1.9, 2.0, 1.9, 2.2, 2.1] },
  { id: "conversions", label: "Conversions", value: "312", change: "+9%", type: "bar", data: [12, 18, 15, 22, 26, 21, 28, 30, 27, 34, 38, 41] },
];
