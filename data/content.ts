/**
 * All copy for the static Logixa landing page.
 * Facts come from logixa.drawlead.com (home, for-*, about, faqs, privacy) and the PRD.
 * Links are in-page anchors only.
 */
import {
  BadgeCheck,
  BarChart3,
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  CalendarClock,
  ClipboardCheck,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  FolderKanban,
  GraduationCap,
  IndianRupee,
  KanbanSquare,
  ListChecks,
  Lock,
  Megaphone,
  Presentation,
  Route,
  Scale,
  Search,
  ShieldCheck,
  UserRound,
  type LucideIcon,
} from "lucide-react";

export const nav = [
  { label: "About", href: "#about" },
  { label: "Benefits", href: "#benefits" },
  { label: "Who it's for", href: "#who" },
  { label: "How it works", href: "#how" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const announcement = {
  text: "Placement season 2026 is open. Colleges can onboard their students today.",
  cta: "See what colleges get",
  href: "#colleges",
};

export const hero = {
  eyebrow: "Campus recruitment · Employment · Career readiness",
  sub: "Logixa is a job and placement portal that connects students, colleges and employers. Students find jobs and internships, colleges run placement drives, and employers hire verified campus talent.",
  cardTitle: "Who are you?",
  cardSub: "Pick your role to see how Logixa works for you.",
  roles: [
    { label: "I'm a student", note: "Find jobs and track applications", href: "#students", icon: GraduationCap },
    { label: "I'm hiring", note: "Post roles and screen applicants", href: "#employers", icon: Briefcase },
    { label: "I run placements", note: "Manage students and drives", href: "#colleges", icon: Building2 },
  ],
  cardFoot: "Free for students · Verified employers and colleges",
};

/** Live numbers from the logixa.drawlead.com homepage. */
export const stats = {
  asOf: "11 Dec 2026",
  items: [
    { value: "24", label: "Open roles" },
    { value: "9", label: "Verified employers" },
    { value: "6", label: "Partner colleges" },
  ],
};

export const whatIs = {
  title: "What is Logixa?",
  sub: "A campus recruitment, employment and career-readiness platform. One place for the whole journey from campus to career.",
  pillars: [
    {
      icon: Briefcase,
      title: "Recruitment",
      body: "Employers post jobs and internships, screen eligible applicants on one pipeline, run interviews and issue offers.",
    },
    {
      icon: Building2,
      title: "Campus placements",
      body: "Colleges manage student records, run placement drives with employers, and track offers and joining by department and batch.",
    },
    {
      icon: Route,
      title: "Career readiness",
      body: "Students build one verified profile, apply to roles they're eligible for and follow every application to the offer.",
    },
  ],
};

export type Card = { icon: LucideIcon; title: string; body: string };

export const benefits: { title: string; sub: string; items: Card[] } = {
  title: "Why choose Logixa?",
  sub: "The whole placement season, on one screen.",
  items: [
    { icon: IndianRupee, title: "Free for students", body: "Profiles, applications and tracking are free. Students never pay to apply." },
    { icon: ListChecks, title: "Eligibility built in", body: "Degree, branch, graduation year, CGPA and backlog rules are checked before anyone applies." },
    { icon: KanbanSquare, title: "One pipeline, end to end", body: "Every candidate moves through the same stages, from application to joining." },
    { icon: CalendarClock, title: "Interviews without clashes", body: "Panel, online, in-person or campus rounds, with overlaps flagged and reminders sent." },
    { icon: BadgeCheck, title: "Verified employers and colleges", body: "Companies are reviewed before they publish jobs. Colleges are verified before they run drives." },
    { icon: BarChart3, title: "Live placement analytics", body: "Placement percentage by department, batch and employer, exportable to CSV or Excel." },
  ],
};

export type Audience = {
  id: "students" | "employers" | "colleges" | "trainers";
  icon: LucideIcon;
  title: string;
  lead: string;
  uses: string[];
  tags: string[];
  soon?: boolean;
};

export const audiences: Audience[] = [
  {
    id: "students",
    icon: GraduationCap,
    title: "Students",
    lead: "Find jobs and internships you're eligible for, and know where every application stands.",
    uses: [
      "Build one verified profile with academics, skills, resume, and LeetCode or Codeforces links",
      "See a role's eligibility rules before you apply, and exactly which one you don't meet",
      "Track each application from Applied to Joined, and accept or decline offers",
    ],
    tags: ["Free", "Jobs & internships", "Campus drives"],
  },
  {
    id: "employers",
    icon: Briefcase,
    title: "Employers",
    lead: "Hire early talent faster, from verified campuses.",
    uses: [
      "Post jobs with eligibility rules, mandatory and preferred skills and screening questions",
      "Shortlist, hold or reject on one applicant pipeline, with notes that stay internal",
      "Schedule interviews and send offers from approved templates",
    ],
    tags: ["Applicant tracking", "Interviews", "Offers"],
  },
  {
    id: "colleges",
    icon: Building2,
    title: "Colleges",
    lead: "Run campus placements with less paperwork.",
    uses: [
      "Import students from CSV or Excel, with a report of the rows that need fixing",
      "Verify academics, create placement drives and invite employers",
      "Set your placement policy and track offers and joining",
    ],
    tags: ["Bulk import", "Placement drives", "Analytics"],
  },
  {
    id: "trainers",
    icon: Presentation,
    title: "Trainers & mentors",
    lead: "Deliver courses and live industry projects to students.",
    uses: [
      "Create courses with lessons, live sessions, assignments and quizzes",
      "Mentor student teams through project milestones and graded submissions",
      "Track attendance and recommend students for certificates",
    ],
    tags: ["Courses", "Live projects", "Certificates"],
    soon: true,
  },
];

/** Live site: "Four steps to the offer." */
export const steps = [
  { title: "Register & verify", body: "Students sign up and verify their email and mobile. Our team verifies employers and colleges.", tag: "Verified accounts" },
  { title: "Discover & post", body: "Employers post roles with eligibility rules. Students discover jobs and internships that fit them.", tag: "Eligibility checks" },
  { title: "Apply & interview", body: "Students apply in one click. Recruiters shortlist and schedule interview rounds.", tag: "Clash-free scheduling" },
  { title: "Offer & join", body: "Offers go out from templates. The student accepts and the college verifies joining.", tag: "Verified placements" },
];

export type Feature = { icon: LucideIcon; label: string };

export const featureGroups: { title: string; items: Feature[] }[] = [
  {
    title: "For students",
    items: [
      { icon: UserRound, label: "Verified student profiles" },
      { icon: FileText, label: "Resume versions & PDF preview" },
      { icon: Search, label: "Job & internship search" },
      { icon: ListChecks, label: "Eligibility checks" },
      { icon: ClipboardCheck, label: "Application status tracking" },
    ],
  },
  {
    title: "For employers",
    items: [
      { icon: KanbanSquare, label: "Applicant tracking system" },
      { icon: CalendarClock, label: "Interview scheduling" },
      { icon: FileCheck2, label: "Offer letters from templates" },
      { icon: Bell, label: "In-app & email notifications" },
      { icon: BarChart3, label: "Recruitment analytics" },
    ],
  },
  {
    title: "For colleges",
    items: [
      { icon: FileSpreadsheet, label: "Bulk student import (CSV / XLSX)" },
      { icon: BadgeCheck, label: "Academic verification" },
      { icon: Megaphone, label: "Placement drives & announcements" },
      { icon: Scale, label: "Placement policy rules" },
      { icon: BarChart3, label: "Placement analytics & exports" },
    ],
  },
];

export const platformBasics: Feature[] = [
  { icon: Lock, label: "Role-based access" },
  { icon: ShieldCheck, label: "Secure document storage" },
];

export const comingSoon: Feature[] = [
  { icon: FolderKanban, label: "Live industry projects" },
  { icon: BookOpen, label: "Training & certificates" },
];

export const about = {
  intro:
    "Logixa is a campus recruitment, employment and career-readiness platform built by the Logixa team, who also run IT services, staffing and lead generation. It brings recruitment, internships and placement management together, so students, colleges and employers work on the same record.",
  quote: "From campus to career, on one platform.",
  points: [
    { icon: Route, title: "What we set out to do", body: "Simplify and digitise campus recruitment, and track students from registration to employment." },
    { icon: GraduationCap, title: "For students", body: "Connect directly with employers, free, with a clear view of every application." },
    { icon: Building2, title: "For colleges", body: "Manage placement activity and outcomes with reports by department and batch." },
    { icon: ShieldCheck, title: "Trust, by design", body: "Verified organisations and role-based access. Built to follow India's DPDP Act, 2023." },
  ],
};

/** From logixa.drawlead.com/faqs */
export const faqs = [
  { q: "What is Logixa?", a: "A campus recruitment, employment and career-readiness platform. Students find jobs and internships, colleges run placement drives and track outcomes, and employers post roles and hire." },
  { q: "Is Logixa free for students?", a: "Yes. Your profile, applications and tracking are free. Optional training may come later, and buying it is never required to apply for ordinary jobs." },
  { q: "How do I register as a student?", a: "Choose Student, enter your details and college, then verify your email and mobile with a one-time code. Your college confirms your enrolment before you can join its campus drives." },
  { q: "Why can't I apply to some jobs?", a: "Employers set eligibility rules such as degree, branch, graduation year, minimum CGPA and backlogs, and your college may have placement rules. The job page tells you which one you don't meet." },
  { q: "Who can see my profile and documents?", a: "Employers see your profile and resume only when you apply to their job. Your college sees your applications only if you choose to share them." },
  { q: "How do colleges onboard their students?", a: "Import students from CSV or Excel, add them one by one, or let them self-register and verify. Imported students get an email invitation to activate their account." },
  { q: "Why is a company pending verification?", a: "We review new employers before they publish jobs, to keep fraudulent listings out. Companies can save drafts meanwhile, and uploading registration documents speeds things up." },
  { q: "Are live projects and training available?", a: "They're coming soon. They will always be optional: you never need to buy or finish training to apply for a job." },
];

export const company = {
  name: "Logixa Technologies",
  addressLines: ["Sandhya Techno 1,", "Khajaguda - Nanakramguda Rd, Radhe Nagar,", "Rai Durg, Hyderabad, Telangana - 500104"],
  website: { label: "www.logixtechnologies.com", href: "https://www.logixtechnologies.com" },
  phones: [
    { label: "+91 83320 00600", href: "tel:+918332000600" },
    { label: "+91 73820 00500", href: "tel:+917382000500" },
  ],
};

export const contact = {
  title: "Get in touch",
  sub: "Questions about onboarding a college, hiring on Logixa or your account? We're here to help.",
  cards: [
    { icon: GraduationCap, title: "Students", body: "Most answers are in the FAQ above. Signed-in students can raise a ticket from Help & Support." },
    { icon: Building2, title: "Colleges", body: "We'll help you import your students and set up your first placement drive." },
    { icon: Briefcase, title: "Employers", body: "Company verification usually takes a few working days after you sign up." },
  ],
};

export const footer = {
  tagline: "Campus recruitment, employment & career readiness. Jobs, internships and campus placements on one platform.",
  columns: [
    { title: "Quick links", links: [
      { label: "About", href: "#about" },
      { label: "Benefits", href: "#benefits" },
      { label: "How it works", href: "#how" },
      { label: "FAQ", href: "#faq" },
    ] },
    { title: "Who it's for", links: [
      { label: "Students", href: "#students" },
      { label: "Employers", href: "#employers" },
      { label: "Colleges", href: "#colleges" },
      { label: "Trainers", href: "#trainers" },
    ] },
    { title: "Platform", links: [
      { label: "Features", href: "#features" },
      { label: "Contact", href: "#contact" },
    ] },
  ],
};
