import type { Pay } from "@/lib/format";

/**
 * Real listings from logixa.drawlead.com/jobs and /internships, captured 11 Dec 2026.
 * Titles are re-cased; pay is normalised (₹ per year → LPA). Replace with the jobs API when available.
 */
export type Job = {
  id: string;
  title: string;
  company: string;
  type: "Full-time" | "Internship";
  mode: "Remote" | "On-site" | "Hybrid";
  locations: string[];
  pay: Pay;
  applyBy: string | null; // display string, e.g. "25 Dec"
  skills: string[];
  freshers: boolean;
};

export const JOBS_CAPTURED_ON = "11 Dec 2026";

export const jobs: Job[] = [
  {
    id: "cmxiqn4f0000oqe01ppb6349u",
    title: "Frontend Developer",
    company: "Drawlead",
    type: "Full-time",
    mode: "Remote",
    locations: ["Chennai", "Bengaluru", "Coimbatore"],
    pay: { kind: "salary", minLakh: 2, maxLakh: 3 },
    applyBy: "14 Dec",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js"],
    freshers: true,
  },
  {
    id: "cmxiscvvw003yqe01jhsr7uk8",
    title: "MERN Stack Developer",
    company: "Drawlead",
    type: "Full-time",
    mode: "On-site",
    locations: ["Chennai"],
    pay: { kind: "salary", minLakh: 2, maxLakh: 3 },
    applyBy: "25 Dec",
    skills: ["MongoDB", "Express.js", "React.js", "Node.js"],
    freshers: true,
  },
  {
    id: "cmx2u5hrx004uno2k02nmw1ug",
    title: "Backend Engineer",
    company: "Nimbus Labs",
    type: "Full-time",
    mode: "Remote",
    locations: ["Remote"],
    pay: { kind: "salary", minLakh: 10, maxLakh: 18 },
    applyBy: "25 Dec",
    skills: ["Python", "Go", "SQL", "AWS"],
    freshers: true,
  },
  {
    id: "cmxint15n004qny01yzacsngj",
    title: "Software Testing",
    company: "Drawlead",
    type: "Full-time",
    mode: "Remote",
    locations: ["Chennai"],
    pay: { kind: "salary", minLakh: 2, maxLakh: 3 },
    applyBy: "20 Dec",
    skills: ["Manual Testing", "SDLC", "STLC"],
    freshers: true,
  },
  {
    id: "cmx2u5hv60056no2kz9iw6gq7",
    title: "Software Engineering Intern",
    company: "Nimbus Labs",
    type: "Internship",
    mode: "Hybrid",
    locations: ["Bengaluru"],
    pay: { kind: "stipend", perMonth: 40000 },
    applyBy: "15 Dec",
    skills: ["JavaScript", "React", "Python"],
    freshers: true,
  },
  {
    id: "cmxeana0r0003nq01o392bfrs",
    title: "Backend Developer Intern",
    company: "Drawlead",
    type: "Internship",
    mode: "On-site",
    locations: ["Coimbatore"],
    pay: { kind: "stipend", perMonth: 10000 },
    applyBy: "20 Dec",
    skills: ["Node.js", "Express.js", "REST APIs"],
    freshers: true,
  },
  {
    id: "cmxfzs6b40001ms0190q73dru",
    title: "MERN Stack Developer",
    company: "Drawlead",
    type: "Full-time",
    mode: "On-site",
    locations: ["Chennai", "Coimbatore"],
    pay: { kind: "salary", minLakh: 2, maxLakh: 3 },
    applyBy: null,
    skills: ["HTML", "CSS", "JavaScript", "React.js"],
    freshers: true,
  },
  {
    id: "cmxiltzmc0044ny0180bw1qox",
    title: "PHP Developer",
    company: "Drawlead",
    type: "Full-time",
    mode: "On-site",
    locations: ["Vellore"],
    pay: { kind: "salary", minLakh: 3, maxLakh: 5 },
    applyBy: "14 Dec",
    skills: ["PHP"],
    freshers: false,
  },
];

/** The six rows shown in "Latest opportunities". */
export const latestJobs = jobs.slice(0, 6);
