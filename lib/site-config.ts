export const SITE_CONFIG = {
  name: "marksgensite",
  tagline: "Professional Online Marksheet & Academic Transcript Generator",
  description:
    "Create, customize, and print beautiful, print-ready academic marksheets and report cards in seconds. Enter your institute name, student details, and subject marks across three professional templates — 100% free and private in your browser.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://marksgensite.vercel.app"),
  creator: "Ayan Developers",
  portfolioUrl:
    process.env.NEXT_PUBLIC_PORTFOLIO_URL || "https://ayandevelopers.vercel.app",
  keywords: [
    "marksheet generator",
    "online marksheet maker",
    "report card generator",
    "academic transcript generator",
    "school marksheet template",
    "college marksheet creator",
    "free marksheet pdf",
    "marksgensite",
    "Ayan Developers",
  ],
} as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is marksgensite?",
    answer:
      "marksgensite is a free, browser-based professional marksheet generator built by Ayan Developers. It lets schools, colleges, coaching institutes, and educators create print-ready academic transcripts and report cards in seconds.",
  },
  {
    question: "How do I generate a marksheet on marksgensite?",
    answer:
      "Enter your institute name and exam details, fill in the student's information, add subjects with full marks and obtained marks, pick one of the three templates (Classic Academic, Modern Minimal, or Executive Prestige), and click Print / Save PDF.",
  },
  {
    question: "Are student marks and institute details stored on a server?",
    answer:
      "No. All marksheet generation, grade calculation, and logo previews happen 100% locally in your browser. No student data is uploaded or stored on external servers.",
  },
  {
    question: "How are percentages, grades, and pass/fail status calculated?",
    answer:
      "marksgensite automatically sums obtained marks and total full marks across all subjects, computes the overall percentage, assigns letter grades (A+ through F), and determines the overall result status based on each subject's passing threshold.",
  },
  {
    question: "Can I save the generated marksheet as a PDF?",
    answer:
      "Yes. Click the Print / Save PDF button to open your browser's print dialog and choose 'Save as PDF'. The layout is formatted for clean A4 printing with exact colors and vector typography.",
  },
];
