import { routes } from "@/lib/links";

/** Live numbers from the logixa.drawlead.com homepage. Never inflate these. */
export const stats = {
  asOf: "11 Dec 2026",
  items: [
    { value: "24", label: "open roles" },
    { value: "9", label: "verified employers" },
    { value: "6", label: "partner colleges" },
  ],
};

export const announcement = {
  text: "Placement season 2026 is open. Colleges can onboard their students today.",
  cta: "See what colleges get",
  href: routes.colleges,
};

export const nav = [
  { label: "Jobs", href: routes.jobs },
  { label: "Internships", href: routes.internships },
  { label: "Students", href: routes.students },
  { label: "Colleges", href: routes.colleges },
  { label: "Employers", href: routes.employers },
  { label: "About", href: routes.about },
  { label: "Contact", href: routes.contact },
];

export const hero = {
  eyebrow: "Campus recruitment · Employment · Career readiness",
  sub: "Students find jobs and internships they're eligible for. Employers hire from verified campuses. Placement cells run the whole season in one place.",
  roles: [
    { label: "I'm a student", note: "One profile, apply free", href: routes.registerStudent },
    { label: "I'm hiring", note: "Post roles, screen eligible applicants", href: routes.registerCompany },
    { label: "I run placements", note: "Import students, run drives", href: routes.registerCollege },
  ],
};

export const quickFilters = [
  { label: "Remote", href: routes.remote },
  { label: "Internships", href: routes.internships },
  { label: "Freshers", href: routes.jobsMatching("fresher") },
  { label: "Chennai", href: routes.jobsIn("Chennai") },
  { label: "Bengaluru", href: routes.jobsIn("Bengaluru") },
  { label: "Coimbatore", href: routes.jobsIn("Coimbatore") },
];

export type RoleTab = {
  id: "students" | "employers" | "colleges" | "trainers";
  label: string;
  title: string;
  comingSoon?: boolean;
  points: { title: string; body: string }[];
  cta: { label: string; href: string };
  more: { label: string; href: string };
};

export const roleTabs: RoleTab[] = [
  {
    id: "students",
    label: "Students",
    title: "Your campus-to-career journey, in one place.",
    points: [
      { title: "One verified profile", body: "Academics, skills, LeetCode and Codeforces links, and versioned resumes. Your college confirms your record once." },
      { title: "Know your eligibility first", body: "Each role shows its degree, branch, CGPA and backlog rules. If you don't qualify, you see exactly why." },
      { title: "Track every application", body: "Follow each one from Applied to Joined, with interview times and offers in one list." },
      { title: "Free to apply, always", body: "No fee to apply. Training is optional and never a condition for ordinary jobs." },
    ],
    cta: { label: "Create your free profile", href: routes.registerStudent },
    more: { label: "More for students", href: routes.students },
  },
  {
    id: "employers",
    label: "Employers",
    title: "Hire early talent faster, from verified campuses.",
    points: [
      { title: "Post with clear rules", body: "Set degree, branch, year, CGPA and backlog limits, plus mandatory and preferred skills. Only eligible students can apply." },
      { title: "One applicant pipeline", body: "Shortlist, hold or reject, and move candidates between stages. Your notes stay internal." },
      { title: "Interviews without clashes", body: "Schedule panel, online or campus rounds. Logixa flags overlaps and sends reminders." },
      { title: "Offers from templates", body: "Send offers, track versions and see acceptance and joining in one place." },
    ],
    cta: { label: "Start hiring", href: routes.registerCompany },
    more: { label: "More for employers", href: routes.employers },
  },
  {
    id: "colleges",
    label: "Colleges",
    title: "Students, drives and outcomes, managed together.",
    points: [
      { title: "Bulk student import", body: "Upload your student list as CSV or Excel. Logixa flags rows with errors so you fix only those." },
      { title: "Academic verification", body: "Confirm CGPA, branch and backlogs once. Employers see verified records." },
      { title: "Drives and invitations", body: "Create a drive, invite employers and get eligibility-based student lists for each role." },
      { title: "Your placement policy", body: "Cap offers, set dream-offer thresholds and limit active applications for your own students." },
    ],
    cta: { label: "Set up your campus", href: routes.registerCollege },
    more: { label: "More for colleges", href: routes.colleges },
  },
  {
    id: "trainers",
    label: "Trainers",
    title: "Courses and live projects, with mentors in the loop.",
    comingSoon: true,
    points: [
      { title: "Courses and sessions", body: "Organise modules and lessons, schedule live or recorded sessions and track attendance." },
      { title: "Live projects", body: "Publish industry projects with milestones, teams and assigned mentors." },
      { title: "Assess and give feedback", body: "Assignments, quizzes and rubric-based grading, with feedback students can act on." },
      { title: "Certificates", body: "Recommend students who finish for verifiable completion certificates." },
    ],
    cta: { label: "Talk to us", href: routes.contact },
    more: { label: "About Logixa", href: routes.about },
  },
];

/** PRD §7.3 campus recruitment workflow. */
export const workflow = [
  { who: "College", title: "Create a placement drive", body: "Pick the batches, set eligibility and invite employers." },
  { who: "Employer", title: "Publish eligible roles", body: "Add roles to the drive with degree, branch and CGPA rules." },
  { who: "College", title: "Verify and notify", body: "Verified students who meet the rules get notified." },
  { who: "Student", title: "Apply and get shortlisted", body: "Students apply in one click. Recruiters shortlist on the pipeline." },
  { who: "Employer", title: "Assess and interview", body: "Schedule tests and rounds. Clashes are flagged before invites go out." },
  { who: "College", title: "Offer and record outcome", body: "The student accepts, the employer confirms joining and the college verifies it." },
];

export const collegeBand = {
  eyebrow: "For placement cells",
  title: "Run campus placements with less paperwork.",
  points: [
    { title: "Bulk import, CSV or XLSX", body: "With a per-row error report." },
    { title: "Academic verification", body: "CGPA, branch, backlogs, batch." },
    { title: "Placement policy rules", body: "Offer caps and dream-offer thresholds." },
    { title: "Offer and joining tracking", body: "Employer confirms, you verify." },
  ],
};

export const trust = {
  verification: [
    { title: "Employers are reviewed before they publish", body: "New companies can save drafts, but nothing goes live until the company is verified." },
    { title: "Colleges are verified before running drives", body: "Only verified institutions can invite employers or add students." },
    { title: "Students verify email and mobile", body: "One-time codes on sign-up. The college confirms enrolment before campus drives." },
    { title: "Placements are confirmed twice", body: "The employer confirms joining, then the placement officer verifies it." },
  ],
  data: [
    { title: "Employers see your profile only when you apply", body: "No browsing of student profiles by default." },
    { title: "Your college sees what you choose to share", body: "Control it in Settings → Privacy." },
    { title: "Recruiter notes stay internal", body: "You see your status history, never private notes." },
    { title: "Built to follow the DPDP Act, 2023", body: "Private file storage, short-lived download links, audit-logged admin actions." },
  ],
};

/** From logixa.drawlead.com/faqs. */
export const faqs = [
  { q: "What is Logixa?", a: "A campus recruitment, employment and career-readiness platform. Students find jobs and internships, colleges run placement drives and track outcomes, and employers post roles and hire." },
  { q: "Is Logixa free for students?", a: "Yes. Your profile, applications and tracking are free. Optional training may come later, and buying it is never required to apply for ordinary jobs." },
  { q: "How do I register as a student?", a: "Choose Student, enter your details and college, then verify your email and mobile with a one-time code. Your college confirms your enrolment before you can join its campus drives." },
  { q: "Why can't I apply to some jobs?", a: "Employers set eligibility rules such as degree, branch, graduation year, minimum CGPA and backlogs, and your college may have placement rules. The job page tells you which one you don't meet." },
  { q: "How do colleges onboard their students?", a: "Import students from CSV or Excel, add them one by one, or let them self-register and verify. Imported students get an email invitation to activate their account." },
  { q: "Why is my company pending verification?", a: "We review new employers before they publish jobs, to keep fraudulent listings out. You can save drafts meanwhile, and uploading your registration documents speeds things up." },
  { q: "Do employers have to provide training or live projects?", a: "No. Taking part is voluntary. Logixa runs training and live projects independently." },
];

export const footer = {
  tagline: "Campus recruitment, employment & career readiness. Jobs, internships and campus placements on one platform.",
  columns: [
    { title: "Opportunities", links: [
      { label: "Jobs", href: routes.jobs },
      { label: "Internships", href: routes.internships },
      { label: "Remote jobs", href: routes.remote },
    ] },
    { title: "For you", links: [
      { label: "Students", href: routes.students },
      { label: "Colleges", href: routes.colleges },
      { label: "Employers", href: routes.employers },
      { label: "Post a job", href: routes.registerCompany },
    ] },
    { title: "Company", links: [
      { label: "About", href: routes.about },
      { label: "Contact", href: routes.contact },
      { label: "FAQs", href: routes.faqs },
      { label: "Help center", href: routes.help },
    ] },
    { title: "Legal", links: [
      { label: "Privacy policy", href: routes.privacy },
      { label: "Terms of service", href: routes.terms },
    ] },
  ],
};
