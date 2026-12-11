/**
 * Central configuration for the DDCET GO website.
 * Update PLAY_STORE_URL on launch day (15 December 2026) and adjust pricing text here.
 */

export const APP_NAME = "DDCET GO";
export const APP_TAGLINE =
  "Practice multiple DDCET mock test papers and turn every report into a higher score.";

export const PLAY_STORE_URL = "";

export const LAUNCH_DATE = "2026-12-15T00:00:00+05:30";
export const LAUNCH_DATE_SHORT = "15 Dec";
export const LAUNCH_DATE_FULL = "15 December 2026";
export const LAST_UPDATED = "11 December 2026";
export const SHOW_COOKIE_BANNER = false;

export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || "https://ddcetgo.com"
).replace(/\/+$/, "");

// All pricing copy lives here so amounts or wording can be changed in one place.
export const PRICING = {
  badge: "Simple, Student-Friendly Pricing",
  headline: "First test free, then a one-time ₹799",
  subheadline:
    "Try your first full mock test completely free. Unlock every remaining practice paper with a single one-time payment—no subscriptions and no recurring charges.",
  freeTier: {
    title: "First Mock Test",
    price: "₹0",
    priceLabel: "Free",
    note: "No card or payment needed",
    description:
      "Take your first full DDCET mock test paper free and inspect all your performance reports before paying anything.",
    points: [
      "1 complete DDCET mock test paper",
      "Full per-topic, per-subject & per-exam reports",
      "Instant answer review and score breakdown",
    ],
  },
  paidTier: {
    title: "All Mock Tests Unlock",
    price: "₹799",
    priceLabel: "One-time payment",
    note: "Not a subscription • No recurring charges",
    description:
      "Unlock multiple different full-length mock test papers for your entire DDCET preparation with one simple payment.",
    points: [
      "Access to multiple different DDCET practice papers",
      "Per-mock-test comparison & overall performance analysis",
      "Anytime customer support included",
    ],
  },
  shortHighlight: "First test free • One-time ₹799 unlock",
};

export const COMPANY_INFO = {
  productBy: "Product by O'Clock Technologies",
  companyName: "O'Clock Technologies",
  email: "ddcetgo@gmail.com",
  phone: "+91 9081908466",
  phoneHref: "tel:+919081908466",
  address: "Rajkot, Gujarat, India",
};

export const DISCLAIMER =
  "DDCET GO is an independent exam-preparation app and is not affiliated with any government or exam-conducting authority.";

export const APP_SCREENSHOTS = [
  {
    id: "home",
    label: "Dashboard",
    src: "/images/home.webp",
    alt: "DDCET GO Android app home dashboard showing student trial test card and score overview",
    width: 360,
    height: 707,
  },
  {
    id: "exams",
    label: "Mock Exams",
    tabLabel: "Exams",
    src: "/images/exams.webp",
    alt: "DDCET GO exams screen listing the free trial test, full mock exam, and subject-wise tests",
    width: 360,
    height: 707,
  },
  {
    id: "result",
    label: "Reports",
    src: "/images/result.webp",
    alt: "DDCET GO results screen displaying recorded exams and subject filter chips",
    width: 360,
    height: 711,
  },
  {
    id: "help",
    label: "Support",
    src: "/images/help.webp",
    alt: "DDCET GO help screen showing frequently asked questions and student support section",
    width: 360,
    height: 709,
  },
];

export const CORE_FEATURES = [
  {
    id: "per-topic",
    iconKey: "Layers",
    title: "Per-Topic Report",
    shortDesc:
      "Pinpoint exactly which syllabus chapters boost your score and which topics need more revision.",
    detailDesc:
      "Every question you attempt is mapped to its DDCET topic. After finishing a paper, see your accuracy, attempted count, and weak chapters right away so your study time goes where it matters most.",
    bullets: [
      "Accuracy percentage broken down chapter by chapter",
      "Spot high-weightage topics where marks are slipping",
      "Focus daily revision instead of guessing what to read",
    ],
  },
  {
    id: "per-subject",
    iconKey: "BookOpen",
    title: "Per-Subject Report",
    shortDesc:
      "Compare your strength across core subjects in one clean view to keep your preparation balanced.",
    detailDesc:
      "DDCET rewards balanced scoring across subjects. Your per-subject report highlights how each subject contributes to your total marks and where a few extra correct answers can lift your overall score.",
    bullets: [
      "Side-by-side subject score and accuracy comparison",
      "Track balance between strong and developing subjects",
      "Clear visual breakdown after every mock test",
    ],
  },
  {
    id: "per-exam",
    iconKey: "FileCheck2",
    title: "Per-Exam Report",
    shortDesc:
      "Review total score, right vs. wrong attempts, skipped questions, and time management for each exam.",
    detailDesc:
      "Understand how you handled the full exam pressure. Inspect correct answers, incorrect attempts, negative marking impact, and unattempted questions in a single structured exam scorecard.",
    bullets: [
      "Complete attempt summary: correct, wrong, and skipped",
      "See how negative marking affected your final total",
      "Review pace and question selection strategy",
    ],
  },
  {
    id: "per-mock-test",
    iconKey: "TrendingUp",
    title: "Per-Mock-Test Report",
    shortDesc:
      "Practice multiple different papers and compare your progress from Mock Paper 1 onward.",
    detailDesc:
      "With multiple different mock test papers inside DDCET GO, each attempt gets its own dedicated report card—making it easy to compare Paper 1, Paper 2, Paper 3, and beyond side by side.",
    bullets: [
      "Individual report saved for each mock test paper",
      "Compare score trends across multiple practice papers",
      "First mock test free so you can experience the format",
    ],
  },
  {
    id: "overall-analysis",
    iconKey: "BarChart3",
    title: "Overall Performance Analysis",
    shortDesc:
      "Combine all your completed tests into one big-picture view of your readiness and consistency.",
    detailDesc:
      "Instead of looking at one test in isolation, Overall Performance Analysis brings together your cumulative accuracy, average score trend, and consistent strong or weak areas across every test you have taken.",
    bullets: [
      "Cumulative accuracy and score trajectory over time",
      "Identify recurring mistakes across multiple papers",
      "Clear readiness snapshot before exam day",
    ],
  },
  {
    id: "customer-support",
    iconKey: "Headphones",
    title: "Customer Support Available Any Time",
    shortDesc:
      "Get dependable help whenever you have a question about a test, report, or your unlock access.",
    detailDesc:
      "Stuck with an app question, payment confirmation, or feedback on a paper? Our support team at O'Clock Technologies is available to assist students anytime.",
    bullets: [
      "Reachable anytime via email and our contact form",
      "Help with test access, reports, or account queries",
      "Direct support from the team behind DDCET GO",
    ],
  },
];

export const FAQ_ITEMS = [
  {
    question: "What is DDCET GO?",
    answer:
      "DDCET GO is an Android mock test preparation app created by O'Clock Technologies for Diploma students preparing for the Diploma to Degree entrance test (DDCET). It offers multiple practice papers along with detailed score and topic reports.",
  },
  {
    question: "Which exam does DDCET GO cover?",
    answer:
      "The app is focused specifically on the Diploma to Degree entrance test (DDCET), helping Diploma students practice exam-style papers and review subject and chapter performance.",
  },
  {
    question: "Is the first mock test free?",
    answer:
      "Yes. Your first mock test in DDCET GO is completely free so you can experience the test flow and inspect the full performance reports before deciding to unlock the rest.",
  },
  {
    question: "How much does full access cost, and is it a subscription?",
    answer:
      "Full access is a single one-time payment of ₹799 that unlocks all remaining mock test papers. There is no subscription and no recurring monthly or yearly charge.",
  },
  {
    question: "Which performance reports are included?",
    answer:
      "Every test generates a per-topic report, per-subject report, per-exam report, per-mock-test report, and an overall performance analysis across your completed attempts.",
  },
  {
    question: "When will DDCET GO launch on Google Play, and how do I reach support?",
    answer:
      "DDCET GO launches on Google Play on 15 December 2026. Customer support is available any time via our Contact Us page, by email at ddcetgo@gmail.com, or by phone at +91 9081908466.",
  },
];
