# Logixa landing page — research

Research for the new public landing page at `/`. It covers the PRD (`Portal Rqmt doc 2`), all 15 live Logixa routes (fetched 11 Dec 2026), Unstop and Blackbucks Internships, and colours sampled from `public/brand/logixa-logo.png`.

---

## 1. Before we build: blockers

| # | Issue | What I propose |
|---|---|---|
| 1 | **Node.js and npm are not installed** on this machine (`node` and `npm` are not recognised). Next.js cannot be scaffolded, run or built without them. | Install Node 20 LTS or newer from nodejs.org. |
| 2 | **The LX mark PNG has a solid black background** (24-bit, no alpha). You've since shared the **full lockup on white**: the LX mark, the "LOGIXA" wordmark with a teal X, and "IT SERVICES • STAFFING • LEAD GENERATION" inside a blue-to-teal ring. It arrived in chat only, so it is not on disk. | Save it as `public/brand/logixa-lockup.png`. I'll use the mark from it on white backgrounds, and the ringed badge for the favicon and the white badge on navy. I'll remove the black background from the original mark only as a fallback. |
| 3 | The PRD PDF is not in the project folder. I read it from the copy you attached in chat. | No action needed, unless you want it committed. |
| 4 | This repo also holds the earlier `careers.html` demo, which has nothing to do with Logixa. | Delete it when the Next.js app is scaffolded, unless you want to keep it. |

---

## 2. What Logixa says today (verified on the live site)

### Brand
- **Wordmark:** "LOGIXA" in uppercase, next to the mark at `/brand/logixa-mark.png`.
- **Tagline (H1):** "From campus to career, on one platform."
- **Eyebrow:** "Campus recruitment · Employment · Career readiness"
- **Footer line:** "Campus recruitment, employment & career readiness. Jobs, internships and campus placements on one platform."
- **About page:** says Logixa is built by the Logixa team (IT services · staffing · lead generation).

### Real stats (homepage, live)
**24** open roles · **9** verified employers · **6** partner colleges. These are the only real numbers on the site.
- `/internships` shows **3** open internships, and `/jobs?mode=REMOTE` shows **4** remote roles.
- The hero mockup's "96% Match rate" is illustrative. I won't present it as a stat.

### Real CTAs and routes
| Label | Route |
|---|---|
| Get started / Create an account / Join Logixa free | `/register` |
| I'm a student / Create your (free) profile | `/register?type=STUDENT` |
| I'm hiring / Start hiring / Post a job | `/register?type=COMPANY` |
| I run placements / Set up your campus | `/register?type=COLLEGE` ← this route is not in the brief's list but is used live |
| Sign in | `/login` (`?as=student` / `?as=company`) |
| View all jobs / See all jobs | `/jobs` |
| Remote roles | `/jobs?mode=REMOTE` ← the only confirmed query parameter |
| Talk to us | `/contact` · support: `/contact?topic=SUPPORT` |

**Search parameters are unconfirmed.** The `/jobs` filters are labelled Keyword, Skills, Location, Company, Job type, Work mode, Eligible degree, Min salary, Experience, Deadline and Sort. However, apart from `mode=REMOTE`, their query-parameter names are not visible. The brief asks for `/jobs?q=…&location=…`. **Can you confirm the real parameter names** (for example `q`, `location`, `type=INTERNSHIP`)? Until then, I'll use `q` and `location` behind one constant so they're easy to change.

### Existing section headlines (good, plain copy worth keeping)
- **Who it's for:** "Built for every side of campus hiring."
- **Why Logixa:** "The whole placement season, on one screen." Features: One pipeline, end to end · Eligibility built in · Interviews without clashes · Live placement analytics · Verified employers & colleges · Campus drives made simple.
- **How it works:** "Four steps to the offer." The steps are Register & verify → Discover & post → Apply & interview → Offer & join.
- **Students:** "Your campus-to-career journey, in one place."
- **Colleges:** "Run campus placements with less paperwork."
- **Employers:** "Hire early talent faster, from verified campuses."
- **Announcement bar:** "Placement season 2026 is open — colleges can onboard their students today." with a "Learn more" link to `/for-colleges`.
- **Closing:** "Ready to get started?" Employers and colleges are verified "within a few working days".

### Real listings (public view; 8 visible out of 24 jobs + 3 internships)
| Title (cleaned) | Company | Type · Mode | Location | Pay (formatted) | Apply by | Skills |
|---|---|---|---|---|---|---|
| MERN Stack Developer | Drawlead | Full-time · On-site | Chennai | ₹2–3 LPA | 25 Dec | MongoDB, Express.js, React.js, Node.js |
| Frontend Developer | Drawlead | Full-time · Remote | Chennai, Bengaluru, Coimbatore | ₹2–3 LPA | 14 Dec | HTML5, CSS3, JavaScript, React.js |
| Software Testing | Drawlead | Full-time · Remote | Chennai | ₹2–3 LPA | 20 Dec | Manual Testing, SDLC, STLC |
| PHP Developer | Drawlead | Full-time · On-site | Vellore | ₹3–5 LPA ⚠ | 14 Dec | PHP |
| MERN Stack Developer | Drawlead | Full-time · On-site | Chennai, Coimbatore | ₹2–3 LPA | — | HTML, CSS, JavaScript, React.js |
| HR Executive | Drawlead | Full-time · Remote | Remote | ₹2–3 LPA ⚠ | 19 Dec | — |
| Backend Engineer | Nimbus Labs | Full-time · Remote | Remote | ₹10–18 LPA | 25 Dec | Python, Go, SQL, AWS |
| Backend Developer (Intern) | Drawlead | Internship · On-site | Coimbatore | ₹10,000/month | 20 Dec | Node.js, Express.js, REST APIs |
| Software Testing (Intern) | Drawlead | Internship · Remote? ⚠ | — | ₹9,995/month | 21 Dec | Manual Testing, SDLC, STLC |
| Software Engineering Intern | Nimbus Labs | Internship · Hybrid | Bengaluru | ₹40,000/month | 15 Dec | JavaScript, React, Python |

⚠ **Data issues to fix in the product, not only in the landing page:**
- PHP Developer shows "₹3 – ₹5 / year", and HR Executive shows "₹2 – ₹3 / year". Both should be LPA.
- The Software Testing internship shows On-site and Remote together.
- Titles have inconsistent capitalisation ("frontend developer", "MERN STACK").

On the landing page, I'll clean the casing and show pay as "₹3–5 LPA".

**Listings will be stale within days.** All the apply-by dates are 14–25 Dec. That's why `/data/jobs.ts` is a stopgap. The real fix is to read from the Logixa jobs API, if one is exposed.

### Trust, legal and FAQ facts we can state truthfully
- **Free for students:** no payment to apply. Training is optional and never required for ordinary jobs (also a PRD rule).
- **Verification:** employers are reviewed before they can publish, and drafts are allowed meanwhile. Students verify by email and mobile OTP, and their college confirms enrolment. Placements are verified by the placement officer after the employer confirms joining.
- **Privacy:** employers see a profile only after the student applies. Colleges see applications only if the student shares them. Recruiter notes are hidden from students, and admin actions are audit-logged. Files use private storage and short-lived signed links.
- **Data-protection compliance:** the privacy policy says Logixa *"intend[s] to comply with … the Digital Personal Data Protection Act, 2023"*. Both policies are marked **working drafts pending legal review**. The landing page should say "built to follow the DPDP Act, 2023", not "compliant".
- **FAQs:** there are 12 FAQs across four groups (General, Students, Colleges, Employers). I'll reuse 6–8 of them.
- **Testimonials:** all three are labelled "Demo" (Priya Sharma, Dr. Kavitha Raman, Ritika Menon). **I propose leaving the section out.** Demo quotes on a public page hurt trust more than having none.
- **No public email, phone or address** appears anywhere; the only contact route is the form.

### Weak spots on the current site
- The hero has an inline graduate photo plus stock Unsplash photos (handshake, students walking). The brief rules these out, so I'll replace them with product UI.
- The "Who it's for" section is three identical cards, and the "Why Logixa" section is six similar tiles.
- The `/register?type=COMPANY` side panel shows the student mockup ("96% Job match").
- The "Four steps" in How it works don't match the PRD's 6-step campus workflow (PRD 7.3).

---

## 3. PRD points that shape the page

- **§1 Positioning:** recruitment, internships, live projects, skill development and career-readiness tracking in one platform.
- **§3 Roles:** students, college admins and placement officers, employer admins and recruiters, trainers and mentors, and admins.
- **§4 Public site:** hero, benefits, role entry points, how it works, success metrics, testimonials and registration CTAs; searchable listings (type, skills, location, eligibility, stipend/salary, deadline); and a programme catalogue.
- **§5.4 Application lifecycle:** Applied → Under Review → Shortlisted → Assessment / Interview → Selected / Offered (or Rejected). The hero tracker uses this sequence.
- **§5.5 / 5.6 / 8 Live projects & training:** these are P1, so the page marks them **"Coming soon"**. Training stays independent of job eligibility.
- **§6.6 Business rule:** employers may join projects and training but are never required to.
- **§7.2 Colleges:** bulk CSV/XLSX import, academic verification, batches, drives, eligibility lists, offer and joining tracking, analytics by department, batch and employer, and placement policies.
- **§7.3 Campus workflow (6 steps):** college creates a drive → employer publishes eligible roles → college verifies and notifies students → students apply and recruiters shortlist → assessments and interviews → offers issued and outcomes recorded.
- **§11 UI:** blue and white, WCAG 2.2 AA, and breakpoints at ≥1200, 768–1199 and <768.
- **§18 Open decisions:** see section 7 below.

---

## 4. What to take from the references

**Unstop.** The homepage is behind a cookie wall, so I read its `llms.txt` and the internship sub-portal instead.
- *Take:* opportunity cards with dense, scannable facts (type tag, days left, counts), quick category and location filters, plain stat counters, and named employers as proof.
- *Avoid:* the mega-menu with dozens of city and skill links, "Featured" rows that mix competitions with jobs, the "Unlock …" headline, and the badge and counter noise. Its proof uses large numbers, but **ours must stay real and small** (24 / 9 / 6). I'll present them as "live today" rather than as boasts.

**Blackbucks Internships**
- *Take:* one clear primary CTA, a numbered learning path, a clean three-column footer (Quick links / Products / Legal), and a human trust block.
- *Avoid:* "Empower Your Future" filler, five similar text-card sections in a row, a streams list with no data (no company, pay or deadline), the same CTA repeated three times, Google-only sign-up, and a stale © 2024 footer.

**What both do badly, and what we'll do better**
1. **Neither shows the product.** We'll build UI previews in HTML: an application tracker, an ATS pipeline, an eligibility check and placement analytics.
2. **Neither talks to colleges or employers properly.** Ours will have a tabbed panel for each role and a full navy band for colleges.
3. **Their listings lack decision data.** Each Logixa row will show mode, location, pay in LPA, skills and an "Apply by" date.
4. **They rely on generic or vague proof.** We'll use only verified numbers and process facts (how verification works and who sees what).

---

## 5. Design tokens (sampled from the logo)

I sampled the logo pixels and grouped similar colours. The blue runs from `#0056E2` at the top of the L to `#00277F` in the swoosh. The teal ranges from `#009281` to `#009E90`.

| Token | Hex | Use | Contrast on white |
|---|---|---|---|
| `navy` | `#012070` | Deep sections, headings, footer. Kept from the brief, close to the swoosh `#00277F`. | 14.6 : 1 |
| `blue` | `#0047B8` | L colour (centre sample): primary buttons, links | ≈ 7.9 : 1 |
| `blue-bright` | `#0056E2` | Hover and focus ring | ≈ 5.9 : 1 |
| `teal` | `#00927F` | X and arrow colour: fills, nodes, success, "rising" moments | ≈ 3.9 : 1 → **large or non-text only** |
| `teal-ink` | `#00786A` | Teal used as text (chips, "Meets") | ≈ 5.4 : 1 ✓ AA |
| `surface` | `#F7F8FB` | Off-white section background | — |
| `ink` / `muted` / `hairline` | `#0B1220` / `#5B6478` / `#E3E7EF` | Body text, secondary text, borders | muted ≈ 6.0 : 1 |
| `danger` | `#C2261B` | Rejected or error chips only | ≈ 6 : 1 |

The brief's suggested `#1747C8` and `#18A57E` were close but not exact. With `#18A57E`, white text fails AA, so teal never carries small white text. The blue-to-teal gradient appears only in the logo and one thin progress line.

**What the full lockup confirms:**
- The wordmark is a heavy geometric sans in navy, with the **X in teal**. That matches the `navy` and `teal` tokens above.
- The site header wordmark should repeat the treatment: "LOGI" in navy, "X" in teal, "A" in navy.
- The lockup's line "IT services · staffing · lead generation" describes the parent business, not this campus platform. I'll keep it **off the landing page** and use the platform tagline instead.
- The ringed badge works well as the favicon and app icon.

**Typography:** Bricolage Grotesque (display) and Geist Sans (text), via `next/font`. The type scale is 14 / 16 / 20 / 28 / 40 / 60. Headings use tight tracking (−0.02em), and body text uses a line-height of 1.6. One italic accent word appears in the H1: "From campus to *career*".

**Signature motif:** the rising line with three dots. It appears once as the hero tracker's path (Applied → Shortlisted → Offered) and once as the connector in the How it works timeline. Arrows lean forward (`ArrowUpRight`).

---

## 6. Final section list

| # | Section | Layout | Content source |
|---|---|---|---|
| 1 | Announcement bar | Thin navy strip | Live copy → `/for-colleges` |
| 2 | Nav | Sticky and compact on scroll. On mobile, a disclosure menu with focus trap. | Live nav, plus `/login` and `/register` |
| 3 | **Hero** | Asymmetric split. Left: H1, subcopy, search (keyword + location + Jobs/Internships toggle), three role entry points and live stats (24/9/6). Right: animated tracker on the rising-dot path. | Live copy, PRD 5.4 |
| 4 | Live opportunities strip | Slow marquee of real roles (paused on hover and under reduced motion), plus quick-filter chips: Remote · Internships · Freshers · Chennai · Bengaluru · Coimbatore | `/jobs` data. Only Remote has a confirmed parameter (see §2). |
| 5 | Built for every side of campus hiring | Accessible tabs (Students / Employers / Colleges / Trainers). Each tab has 3–4 PRD capabilities, a mini UI preview and a CTA. The Trainers tab says "Coming soon". | PRD 5–8, live for-* pages |
| 6 | How it works | Horizontal connected timeline with the six PRD steps. It becomes vertical on mobile. | PRD 7.3 |
| 7 | Why Logixa | Bento grid. A large ATS-pipeline tile, with smaller tiles for eligibility check, clash-free interviews, analytics, verification and drives. | Live "Why Logixa" + PRD 6.4/6.5 |
| 8 | Latest opportunities | Dense six-row list (not cards) with "View all jobs" | Real listings |
| 9 | Live projects & training | Compact split panel marked "Coming soon", stating that training is never required to apply | PRD 5.5, 5.6, 8, §6.6 rule |
| 10 | For colleges | Full-width navy band with a placement-analytics-by-department preview, four capabilities and "Set up your campus" | PRD 7.2, live `/for-colleges` |
| 11 | Trust & verification | Two-column fact list (no icon cards) | Live FAQ, privacy and about pages |
| 12 | FAQ | Accordion with 6–8 questions and a link to `/help` | Live `/faqs` |
| 13 | Final CTA | Headline plus three role buttons | Live CTAs |
| 14 | Footer | Logo and tagline. Columns: Opportunities · For you · Company · Legal. © 2026 Logixa. | Live footer (adds "Create a student profile") |

**Left out:** the testimonials section. All existing quotes are demo content, as noted in section 2.

---

## 7. PRD §18 open decisions: what I'll assume unless you say otherwise

| # | Decision | Assumption for the landing page |
|---|---|---|
| 1 | Open registration or partner colleges only? | **Open.** Any student can register, and college verification is needed only for campus drives (this matches the live FAQ). |
| 2 | Can employers search student profiles directly? | **No.** Employers see applicants only (this matches the privacy page). |
| 3 | Do job postings need admin approval? | Company **verification** is required before publishing. I'll say nothing about per-job approval. |
| 4 | Can colleges set their own placement policy? | **Yes.** This is live under Placement Policy. |
| 5 | Will training be free, paid or mixed? | Not stated. It will be shown as "Coming soon" with no pricing. |
| 6 | Are assessments and video interviews built in or integrated? | Not stated. The page will say "schedule interviews" without naming a provider. |
| 7 | What is the commercial model? | Not stated. The page will say "Free for students" only, with no employer pricing. |
| 8 | Multilingual or a mobile app? | English only, with no app badges. |
| 9 | Multiple offers per student? | Set by college policy (live FAQ: offer caps and dream-offer thresholds). |
| 10 | Who verifies placements? | The placement officer, after the employer confirms joining (live FAQ). |

---

## 8. Questions for you

1. Should I install Node, or will you? Building can't start without it.
2. Can you save the full logo you sent as `public/brand/logixa-lockup.png`? Images pasted in chat don't reach the project folder.
3. What are the real `/jobs` query parameters for keyword, location and internships?
4. Can I drop the testimonials section?
5. Can I delete `careers.html`?

On your OK, I'll scaffold Next.js in this repo and build to the section list above.
