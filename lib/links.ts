/**
 * All links point at the live Logixa app. Override the host with NEXT_PUBLIC_LOGIXA_URL
 * (for example "" when this page is served from the same domain).
 */
export const LOGIXA_URL = process.env.NEXT_PUBLIC_LOGIXA_URL || "https://logixa.drawlead.com";

export const url = (path: string) => `${LOGIXA_URL}${path}`;

/**
 * Query parameters for /jobs. Only `mode=REMOTE` is confirmed on the live site;
 * `q` and `location` are assumptions (RESEARCH.md §2). Change them here only.
 */
export const JOB_PARAMS = { keyword: "q", location: "location", mode: "mode" } as const;

export const routes = {
  home: url("/"),
  jobs: url("/jobs"),
  internships: url("/internships"),
  remote: url(`/jobs?${JOB_PARAMS.mode}=REMOTE`),
  jobsIn: (city: string) => url(`/jobs?${JOB_PARAMS.location}=${encodeURIComponent(city)}`),
  jobsMatching: (keyword: string) => url(`/jobs?${JOB_PARAMS.keyword}=${encodeURIComponent(keyword)}`),
  job: (id: string) => url(`/jobs/${id}`),
  students: url("/for-students"),
  colleges: url("/for-colleges"),
  employers: url("/for-employers"),
  about: url("/about"),
  contact: url("/contact"),
  faqs: url("/faqs"),
  help: url("/help"),
  privacy: url("/privacy"),
  terms: url("/terms"),
  login: url("/login"),
  register: url("/register"),
  registerStudent: url("/register?type=STUDENT"),
  registerCompany: url("/register?type=COMPANY"),
  registerCollege: url("/register?type=COLLEGE"),
} as const;
