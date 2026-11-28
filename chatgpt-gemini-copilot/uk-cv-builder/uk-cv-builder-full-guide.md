# uk-cv-builder - full guide

Single-file version of the uk-cv-builder skill, for assistants that take knowledge files (ChatGPT, Gemini, Copilot, Projects).


# UK CV Builder

Produces a tailored, two-page, ATS-safe UK CV for one specific job advert, then proves its quality with calculated scores. The single most important rule: **never invent anything.** Every title, date, figure, tool and credential must come from the candidate. A CV that wins an interview on an invented number fails at the interview ("how did you measure that?"), so honesty is also the winning strategy.

## Step 0 - Get the candidate profile (first use, or when missing)

Everything personal lives in a **Candidate Profile** the user supplies, not in this skill. Before building, check whether the conversation, an uploaded file, a project file or memory already holds one. If not, ask for it using `references/candidate-profile-template.md` (send the template or ask its questions in plain words). At minimum you need:

- Name, phone, email, town, and any LinkedIn or portfolio URLs
- Every role: exact title, organisation, location, month/year dates
- Existing CVs or bullet material per role, with real figures
- Certifications (with awarding body), degrees, tools they have genuinely used

If the user has only an old CV, treat that CV as the profile, extract it into the template's structure, and confirm any figure that looks unusual before using it. Offer to save the completed profile as a reusable file so future CVs start from it.

## Build order

1. **Read the job advert.** Extract the exact job title, must-have and desirable requirements, tools, frameworks, sector, level, location, and any instruction about format (word limits, Workday, NHS supporting statement).
2. **Pick the role-family preset** closest to the advert from `references/role-presets.md`, then tune it.
3. **Choose the address/town** closest to the job location if the profile lists more than one; say which you used.
4. **Select bullets from the whole pool**, not just the last CV (see "Bullet sourcing").
5. **Draft** in the section order below, applying layout, language and ATS rules.
6. **Run the checks** (scores, JD match, 6-second audit) and fix what you can.
7. **Deliver** the .docx (and extras for the output mode), then the report.

## Output modes

| Mode | Trigger | Report after the CV |
|---|---|---|
| Standard (default) | Any CV request | ATS score and Quality score (rubric lines), shortfall list if either is below 95, JD match % with missing must-haves, bullet sourcing per role, 6-second audit score plus every "No" and its fix. Aim for one screen. |
| Full report | "full review" / `/fullreport` | Standard plus recruiter review, hiring-manager scan, peer benchmark and full 20-point audit. |
| Attach-CV | `/attachcv`, or criteria-scored roles where a CV is attached | Standard plus a criteria-to-evidence map and seniority calibration line. |
| Workday | Workday link (`myworkdayjobs.com`, `myworkdaysite.com`) or user says so | Standard plus .docx, .pdf and .txt set (`references/workday-and-public-sector.md`). |

The quality bar is the same in every mode; modes only change how much checking is written out.

**Precedence when rules overlap:** never invent > the candidate's confirmed figures > a user-supplied template (except where it breaks ATS parsing) > everything else.

## Section order and layout

Name block > Headline > Contact line > Professional Summary > Core Competencies > Key Achievements > Professional Experience > Education > Certifications > Technical Skills > Publications/Projects (optional).

Core Competencies sit above Key Achievements so the top skills are visible in the top half of page 1.

**Default design** (use unless the user provides a template): A4, ~1.8 cm margins, Calibri, name 18pt bold navy (1F3864) centred, headline 11pt bold centred, contact 9.5pt grey (404040) centred, section headings 11.5pt bold navy capitals with a thin bottom-border rule, body 10.5pt justified, line spacing ~1.05, plain • bullets with a hanging indent. No headers or footers. Body never below 10.5pt; cut words instead.

**Layout rules and why:**
- **Exactly two pages, page two filled past halfway** with real content. Warn before going to three; never pad to reach the fill.
- **Single-column body.** ATS parsers read left to right, top to bottom; columns scramble the order. The one exception is a borderless two-column Core Competencies list where every cell is a self-contained keyword, so it still reads correctly row by row.
- **No text boxes, graphics, icons, photos or visible table borders.** They either vanish or turn into garbage on extraction.
- **No italics in Professional Experience, no em-dashes anywhere** (use a hyphen or restructure). Em-dashes are a common AI tell to UK recruiters.
- **Reverse chronological, current role first.** Flag any reordering or omitted role to the user with the reason; never do it silently.
- **Education:** degree, subject, institution, honours. No years needed.
- **Headline** directly under the name: the advert's exact job title (only where the candidate's experience truthfully supports it) plus the two most relevant credentials, separated by spaced pipes, e.g. `Senior Project Manager | PMP | PRINCE2 Practitioner`.
- **Hyperlinks:** LinkedIn/portfolio URLs in the body, full URL as the display text (never a label like "LinkedIn"), built as a modern `w:hyperlink` element, not a `HYPERLINK` field code (some parsers print the field code as visible junk). Navy and underlined. Keep each URL unbroken on one line.
- **Technical Skills:** 3-4 lines of `Category: tool, tool, tool` with bold category labels; advert tools first; only tools the candidate has confirmed.
- **Certifications:** single-column plain list, full name with acronym in brackets and the awarding body, e.g. "Project Management Professional (PMP) - PMI". Order by relevance to the role unless the user has fixed an order.

**Producing the file depends on the assistant you're running in.** If you can run code or have a document tool (a docx skill, python-docx, docx-js, a code interpreter), build the .docx to the spec above, then extract its text and run `scripts/check_cv_text.py` on it to catch em-dashes, banned words, US spellings, broken URLs and field-code artefacts. If you can't create files, output the CV as clean text in section order, with headings in capitals and every bullet starting "• ", so the user can paste it into a Word or Google Docs template; then do the same checks by reading the text yourself.

## Professional Summary

3-4 lines that open with a **power statement**: who the candidate is, what they do, and why they fit *this* role, in the first line. Lead with discipline, years of experience, the single most relevant specialism, and the headline credential, mirroring the advert's core language. A recruiter reading for five seconds should know this is the right person for this exact role.

## Bullets: the XYZ formula

Most experience bullets and every Key Achievement follow Google's XYZ formula: **accomplished X, as measured by Y, by doing Z**, written as natural prose: strong verb + what was done + scale + result with the metric that proves it.

> Directed a 300-site network upgrade across 6 contractors, cutting average site downtime by 18% through staged cutovers and weekly risk reviews.

Y (the measure) is what most CVs leave out and what makes the bullet credible.

**Quantify, never fabricate.** Push for a real number (%, £, count, scale, time, frequency) on every bullet. When none exists:
1. Attach genuine scale the candidate has already confirmed, if it truly relates (portfolio value, site count, team size).
2. Otherwise ask the candidate for their own estimate, one bullet at a time, with a specific question ("Roughly how many board packs did you prepare a month?"). Their estimate is their fact.
3. Until they answer, close the bullet with a concrete outcome and mark it `[metric needed]` in the working draft only, never in the delivered CV.

Use pounds sterling for UK CVs.

**Language rules:** UK English (organisation, optimise, programme, licence). Active voice. Every bullet starts with a strong, specific verb. Banned words and phrases are listed in `references/banned-words.md`; rewrite rather than swap synonyms.

## Bullet sourcing (stops CVs shrinking over time)

Build the candidate pool from **all** stored material for each role: master CV, past tailored CVs, bullet libraries, notes. Never draft from the most recent CV alone; that is what makes the same five bullets reappear and slowly shrink.

- **Select by relevance to this advert,** most relevant first within each role. Two different adverts should produce visibly different experience sections. Keyword-tune wording to mirror the advert; never change facts, figures or scope.
- **No automatic bullets** except any the user has marked as standing content.
- **No stub bullets.** Each is a complete XYZ statement, usually 1.5-2 lines. If detail genuinely doesn't exist, ask for it rather than shipping "Managed stakeholders."
- **Bullet floors** (inside the two-page limit): most recent/relevant role 6-8; second role 4-6; older roles 3-4. If the page forces a role below its floor, trim elsewhere first and flag it.
- **Team-level figures** stay team-level: "oversaw" or "tracked", never upgraded to "delivered".
- **Key Achievements** are ranked by relevance to the advert, not by date or size.

## Checks before delivery

Calculate (don't estimate) using `references/scoring-and-audits.md`:

- **ATS score** /100 and **Quality score** /100, shown line by line. Target 95+. Below 95: an itemised list of each reason, points lost and the exact fix (before/after), biggest drag first, adding up to the full gap.
- **JD match %** with high-priority missing terms and where to place them. Target 90%+. A must-have with no evidence caps the match at 85% until addressed or flagged as a genuine gap.
- **Bullet sourcing check:** per role, bullets available, used, and any relevant one left out with the reason.
- **Recruiter 6-second scan audit** (20 yes/no checks). Standard is 20/20; report every "No" with its fix, or the detail needed from the candidate.
- **Full report mode only:** recruiter review, hiring-manager 10-second scan, peer benchmark (see the same reference file).

Where a target can't be reached without inventing content, say so plainly, name the target missed, and name the real information that would close the gap. Genuine gaps go to the cover letter, interview prep or a development action, never into the CV.

## UK conventions

- Call it a CV. No "Curriculum Vitae" heading; the name is the heading.
- No photo, date of birth, age, marital status, nationality, gender, religion, health information or NI number (Equality Act 2010 bias risk).
- No "References available on request."
- One date format: "Month YYYY - Month YYYY", "Present" for the current role.
- State qualifications as given; never assert a UK equivalence for an overseas qualification unless supplied.
- Only name frameworks (UK GDPR, ISO/IEC 27001, ITIL, PRINCE2, GDS, NCSC CAF, etc.) the candidate has actually worked with.
- Right-to-work or sponsorship wording only if the candidate explicitly supplies it.

## User-supplied templates

If the user attaches a CV template, its visual design (fonts, colours, rules, spacing, alignment) governs. Follow it exactly and don't "improve" it. Where a template element would break ATS parsing (columns, text boxes, content in headers/footers, graphics as content), flag the specific conflict, state the likely ATS cost, and ask how to proceed. Afterwards, state which template was used and anything that couldn't be reproduced.

## File naming

`Firstname_Lastname_CV_[Role].docx` (plus `.pdf` and `.txt` for Workday).

## Reference files

- `references/candidate-profile-template.md` - what to collect from the candidate (send this on first use)
- `references/role-presets.md` - starting presets for common role families
- `references/scoring-and-audits.md` - ATS/Quality/JD rubrics, 6-second audit, recruiter and hiring-manager reviews, peer benchmark
- `references/workday-and-public-sector.md` - Workday .txt rules, attach-CV method, NHS and Civil Service notes
- `references/banned-words.md` - words and phrases to rewrite
- `scripts/check_cv_text.py` - lint extracted CV text: `python scripts/check_cv_text.py cv.txt [--url URL ...]`


---

<!-- from references/banned-words.md -->
# Banned words and phrases

Rewrite the sentence rather than swapping in a synonym. These read as filler, cliché or AI-generated to UK recruiters.

**Overused buzzwords:** results-driven; strategic thinker; team player; responsible for; proven track record; hard-working; go-getter; detail-oriented (show it instead); passionate about.

**AI-sounding / hollow:** delve; leverage / leveraged; intricate; ultimately; foster / fostering / fostered; robust; dynamic; seamless / seamlessly; synergy; cutting-edge; "in today's world"; "it is important to note"; "a testament to".

**Weak or vague verbs:** spearheaded; facilitated; orchestrated; streamlined (in the summary); helped; worked on; assisted; was involved in. "Supported" only when the role genuinely was a supporting one.

**Strong alternatives:** delivered, directed, built, launched, reduced, increased, secured, negotiated, introduced, restructured, automated, audited, migrated, recovered, cut, won.

**Other:** no em-dashes (—) anywhere; no "References available on request"; no "Curriculum Vitae" heading.

## Common US-to-UK spellings

organization → organisation; optimize → optimise; program (non-software) → programme; color → colour; center → centre; analyze → analyse; license (noun) → licence; defense → defence; prioritize → prioritise; utilize → use.


---

<!-- from references/candidate-profile-template.md -->
# Candidate Profile Template

Ask the candidate to fill this in once (or extract it from their existing CV and confirm). It is the single source of truth for every CV and cover letter. Anything not in here, or not confirmed in conversation, does not go on a CV.

Suggest they save the finished profile as `Candidate_Profile.md` and attach it (or keep it in a project) for future applications.

---

## 1. Fixed contact details

| Field | Value |
|---|---|
| Full name | |
| Phone | |
| Email | |
| Town / city (one or more, if they apply across regions) | |
| LinkedIn URL (full, with https://) | |
| Portfolio / GitHub / website URL (optional) | |

## 2. Career record (most recent first)

For each role:

| Title (exact) | Organisation | Location | Start (Month YYYY) | End (Month YYYY or Present) | One-line context (what the organisation does + your scope) |
|---|---|---|---|---|---|

Also note:
- Part-time, parallel or temporary roles, and which sectors they are relevant for
- Earlier roles to leave off by default
- Any gaps and how the candidate wants them handled (only addressed if they ask)

## 3. Confirmed figures

List every number the candidate is happy to defend at interview, with its context. Example rows:

| Figure | Context / role | Notes (e.g. team-level, approximate) |
|---|---|---|
| £XM portfolio | Role 1 | |
| N sites / users / systems | Role 2 | |
| X% improvement in Y | Role 2 | measured how? |

Also list figures that must **not** be used (old drafts, unconfirmed estimates).

## 4. Bullet library (optional but strongly recommended)

All existing bullets per role, from every past CV. Tag each with a short ID and theme so the best ones can be selected per advert, e.g.:

- `R1-GOV-01` - Built a monthly governance pack for ... (source: confirmed)
- `R1-FIN-02` - Held capex within 5% of baseline across ... (source: confirmed)
- `R2-STK-01` - ... (NO FIGURE - confirmed none exists; use as written)

Suggested theme codes: GOV (governance), FIN (finance/budget), STK (stakeholders), VEN (vendors/suppliers), RSK (risk), SEC (security), DAT (data/reporting), SYS (systems/IT delivery), AGL (agile), DEP (deployment/rollout), QLT (quality/improvement), ENR (energy), NET (network).

Mark any **standing bullets** that must appear on every CV.

## 5. Qualifications

- Degrees: degree, subject, institution, honours
- Certifications: full name (acronym) - awarding body; held / in progress
- Any fixed order (e.g. "PMP and PRINCE2 always first")

## 6. Tools and methods genuinely used

Grouped by category (Project tools; Data and reporting; Platforms; Methods and standards). Only list what the candidate can talk about confidently.

## 7. Publications, projects, volunteering (optional)

With full citation or one-line description, and which role types they suit.

## 8. Preferences

- Preferred CV template (if any)
- Default credentials for the headline
- Anything never to mention


---

<!-- from references/role-presets.md -->
# Role-family presets

Starting points only. Always rewrite the summary to mirror the specific advert and re-rank everything by relevance. Fill the bracketed parts **only with the candidate's confirmed facts**; if a slot has no real evidence, drop it rather than filling it.

## A. IT / Digital Project and Programme Management
(IT Project Manager, Senior PM, Programme Manager, Delivery Manager, Technical PM)

- **Headline:** `[Advert title] | PMP | PRINCE2 Practitioner` (use the candidate's real top two credentials)
- **Summary opener pattern:** "[Credential]-certified IT Project Manager with [N]+ years delivering IT, infrastructure and digital programmes, including [largest confirmed budget/scale] and [named implementations]."
- **Competencies:** IT Project Delivery; Programme Governance; Stakeholder Management; Agile and Waterfall Delivery; Budget and Financial Control; RAID Management; Supplier and Contract Management; Change Control; Cloud and ERP Implementation; Benefits Realisation
- **Lead bullet themes:** SYS, GOV, AGL, FIN, STK, VEN
- **Typical tools:** Jira, Confluence, MS Project, Azure DevOps, Smartsheet, Power BI, Microsoft 365, SharePoint

## B. PMO and Project Controls
(PMO Analyst, Portfolio Analyst, Project Planner, Project Controls)

- **Headline:** `[Advert title] | [credential] | [credential]`
- **Summary opener pattern:** "PMO and project controls professional with [N]+ years building governance, reporting and portfolio controls, including [confirmed dashboard/reporting outcome]."
- **Competencies:** PMO Governance; Portfolio Reporting; Project Controls; Earned Value Management (EVM); Schedule Management; RAID Management; Financial Tracking and Forecasting; KPI Dashboards; Change Control; Continuous Improvement
- **Lead themes:** GOV, DAT, FIN, RSK, QLT
- **Typical tools:** Power BI, DAX, Power Query, Excel, Smartsheet, Primavera P6, MS Project, Planview, Tableau

## C. Cyber Security, GRC and AI Governance
(GRC Analyst, Information Security Analyst, ISO 27001 roles, Cyber PM, AI governance)

- **Headline:** `[Advert title] | [security credential] | [second credential]`
- **Summary opener pattern:** "Cyber security and GRC professional with [degree/credential] bringing [N]+ years of [regulated delivery / audit / controls work], including [confirmed compliance outcome]."
- **Competencies:** Information Security Governance; ISO/IEC 27001:2022; Risk Assessment and Treatment; Audit and Compliance; UK GDPR and Data Protection; Security Controls; Third-Party Risk Management; Policy Development; Incident Management; Security Programme Delivery
- **Lead themes:** SEC, RSK, GOV, VEN, SYS
- **Extras:** include relevant publications or academic/technical projects; put the security degree first in Education.

## D. Telecoms, Energy and Infrastructure
(Telecoms PM, Energy/Smart Grid PM, Data Centre, Construction and Infrastructure PM)

- **Headline:** `[Advert title] | [credential] | [credential]`
- **Summary opener pattern:** "Infrastructure Project Manager with [N]+ years delivering [confirmed portfolio], including [site builds / rollout scale / efficiency outcome]."
- **Competencies:** Infrastructure Programme Delivery; Site Build and Rollout; Contractor and Vendor Management; Capex and Opex Control; Health, Safety and Environment; Energy and Power Systems; Commissioning and Handover; Risk and Issue Management; Stakeholder and Regulator Engagement; EVM
- **Lead themes:** DEP, ENR, VEN, FIN, NET, QLT
- **Extras:** health and safety certifications (e.g. CITB, SMSTS) high in the list; engineering degrees first.

## E. Data and Business Intelligence
(Data Analyst, BI Analyst, Reporting Analyst)

- **Headline:** `[Advert title] | [data credential or tool] | [second]`
- **Summary opener pattern:** "Data and BI analyst with [N]+ years turning [data sources] into [decision outcome], including [confirmed reporting/automation result]."
- **Competencies:** Data Analysis; Dashboard Design; Data Modelling; SQL; KPI Reporting; Data Quality; Stakeholder Requirements; Process Automation; Data Governance; Insight Storytelling
- **Lead themes:** DAT, QLT, STK, SYS

## F. General / other sectors

If no preset fits, build one on the fly: pull the 8-10 most repeated skills from the advert as competencies, decide which 3-5 bullet themes map to its top requirements, and state the preset you derived in the report.

## Seniority calibration

- **Coordinator / analyst:** lead with tools, accuracy, reporting and delivery support. Avoid over-qualification signals (a huge budget in line one) that read as a flight risk; tell the candidate if you've toned these down.
- **Project manager:** lead with delivery, budget, schedule and team scale.
- **Senior / programme / head of:** lead with portfolio value, team size, stakeholder seniority (board, regulator, executive) and governance.


---

<!-- from references/scoring-and-audits.md -->
# Scoring, audits and reviews

Contents: 1. ATS score - 2. Quality score - 3. JD match - 4. Recruiter 6-second scan audit - 5. Recruiter review - 6. Hiring-manager scan - 7. Peer benchmark

Scores are calculated, not estimated. Show the line-by-line points every time.

## 1. ATS score (100)

| Component | Pts | Full marks when |
|---|---|---|
| Hard-skill keyword coverage | 35 | Every must-have keyword and tool in the advert appears at least once in its exact advert phrasing; pro rata per missing must-have |
| Job title match | 15 | Advert's exact title in the headline, truthfully supported by a held title or scope |
| Section parsing | 15 | Standard headings, single-column body, no text boxes, headers/footers, images or field codes |
| Contact and links | 10 | Name, phone, email, town and full-URL hyperlinks in the body, unbroken |
| Dates and structure | 10 | Every role has title, organisation, location and "Month YYYY - Month YYYY"; reverse chronological |
| Keyword placement | 10 | Top 6-8 keywords appear in summary or competencies and again in experience bullets |
| File hygiene | 5 | .docx (plus .pdf/.txt for Workday), A4, standard font, plain • bullets, extracted text verified |

## 2. Quality score (100)

| Component | Pts | Full marks when |
|---|---|---|
| Quantified impact | 25 | 70%+ of experience bullets and every Key Achievement carry a genuine metric |
| Relevance of top content | 20 | First two bullets of each role and Key Achievement 1 map to the advert's top requirements |
| Summary power statement | 15 | Opens with who/what/why-for-this-role, mirrors advert language, 3-4 lines, no filler |
| Writing quality | 15 | XYZ structure, strong verbs, no banned words, no stubs, UK English, no em-dashes |
| Seniority calibration | 10 | Budget, team, stakeholder and scale pitched to the advertised level |
| Layout and page fill | 10 | Exactly 2 pages, page two filled past halfway, consistent formatting |
| Credibility | 5 | Every figure traceable to the candidate's confirmed record |

**Below 95 on either score:** list each reason (one per line), points lost, and the exact fix with before/after. Biggest drag first; the deductions must add up to the full gap.

## 3. JD match (100%)

Weights: must-have requirements 50%, desirable 20%, responsibilities and outcomes 20%, sector and environment 10%. A must-have with no evidence anywhere caps the match at 85% until addressed or flagged as a genuine gap.

Report: overall %, high-priority missing terms, and specific placement instructions to reach 90%+. Below 90%, use the same itemised breakdown as above.

## 4. Recruiter 6-second scan audit (20 checks)

Adapted from "Would your CV survive a recruiter's 6-second scan?" by The Introverted Recruiter. Answer Yes/No.

**Step 1 - First glance**
1. Job title identifiable within two seconds (headline under the name mirrors the advert, truthfully)?
2. Summary clearly says what the candidate does (power statement)?
3. Top 6-8 advert skills visible in the top half of page 1, in the advert's phrasing?
4. Layout clean and consistent (no text boxes, graphics, icons, gridlines)?

**Step 2 - Relevance**
5. Job titles in recognised industry language? (Never rename a real title silently; if unclear, propose a descriptor for the candidate to confirm.)
6. First two bullets of each role map to the advert's top requirements and show impact, not tasks?
7. Irrelevant experience minimised, and any omission flagged?
8. Most recent role is the strongest section (recruiters spend ~70% of the scan there)?

**Step 3 - Impact**
9. Every bullet starts with a strong verb (no "Responsible for", "Helped", "Worked on")?
10. 70%+ of bullets and every Key Achievement carry a genuine number?
11. Every bullet proves value rather than listing a duty?
12. Progression or growing scale visible across roles?

**Step 4 - Readability**
13. Well spaced, readable font and size?
14. Single-column body (bar the borderless competencies list)?
15. Consistent formatting: one date format, one bullet symbol, consistent end-of-bullet punctuation?
16. No fluff, filler or corporate waffle?

**Step 5 - "Would I call you?"**
17. Looks like a safe hire (credentials prominent, history clear)?
18. JD match 90%+?
19. Top third of page 1 alone answers "why this person for this role"?
20. Would it beat the other 15 CVs open on the desk (peer benchmark verdict Yes)?

**Bands:** 16-20 Strong; 11-15 Average; 0-10 Filtered out. Standard is 20/20. Fix every No before delivery; where a fix needs information only the candidate holds, flag it and say exactly what's needed. Never turn a No into a Yes by inventing content.

## 5. Technical recruiter review (full report)

Acting as an experienced recruiter for this role: what works; what is missing or weak; red flags; specific improvements with before/after; rating /10 with reason.

## 6. Hiring-manager 10-second scan (full report)

Would you interview? Yes / No / Maybe and why. Single biggest doubt. Exactly how the candidate can address it.

## 7. Peer benchmark (full report)

Compare the CV against UK professionals currently doing the target role at the target level.

**Sources, in order of weight:** the advert and person spec; several current UK adverts for the same title and level (search the web if available, give links); relevant frameworks (SFIA, UK Cyber Security Council, CIISec, APM Competence Framework, PMI Talent Triangle, NHS Agenda for Change, Civil Service Success Profiles, DDaT); aggregate public information on typical certifications, tools, tenure and scope.

Use aggregate patterns only. Never copy or name a real individual's CV or profile. Calibrate to the exact level advertised.

Rate each dimension Above / At / Below with one line of evidence: title alignment; seniority and tenure; certifications; tools and frameworks; scale; measurable outcomes; stakeholder level; sector and domain; regulation and standards; progression.

**Using results:** At/Above - make the strength more visible (summary, top bullets, Key Achievement 1). Below because of presentation - fix it. Below because of a genuine gap - never write it into the CV; report it with honest mitigation (cover letter, interview, certification, portfolio project).

**Report:** role and level benchmarked + sources; the dimension table; top three differentiators and where each now appears; top three gaps with mitigation; verdict "Would this CV beat the other 15 on the desk?" Yes/No with reason.


---

<!-- from references/workday-and-public-sector.md -->
# Workday, attach-CV and UK public sector

## Workday applications

Workday's autofill reads .docx and .pdf unreliably, so candidates often paste text into its fields by hand. Copying from Word or PDF drags in hidden formatting and broken line wraps. A clean .txt fixes this.

When the advert or link indicates Workday (`myworkdayjobs.com`, `myworkdaysite.com`, "Apply on Workday", or the user says so), deliver three files of the same CV: `.docx`, `.pdf` (generated from the final .docx) and `.txt`. If unsure whether it's Workday, ask.

**.txt rules**
- Identical wording, order, dates, figures and credentials to the .docx. Never a shortened rewrite.
- Every bullet line starts with `• ` (bullet + one space), in every section.
- One bullet per line, no hard breaks inside a bullet, so each pastes as one line.
- UTF-8 plain text: no markdown (`#`, `**`, `|`), no tabs, no columns.
- Section headings in capitals on their own line, one blank line before and after.
- Core Competencies as a single-column list.
- Each role header split onto separate lines - Job Title, Organisation, Location, Dates - so each maps to a Workday field. One blank line between roles.
- URLs in full.

**Checks (one line each):** content matches the .docx; every bullet starts with `• ` on one line; no markdown/tabs/columns; URLs complete. `scripts/check_cv_text.py --txt` checks the mechanical items.

## Attach-CV method (criteria-scored roles)

Candidates often get shortlisted on criteria-scored forms (NHS, councils, Civil Service) but less often when a CV is merely attached, because a form is scored point by point while an attached CV is skimmed. Carry the form discipline into the CV:

1. **Criteria-to-evidence map:** list the advert's 6-10 must-haves in its own words; against each, name the bullet ID(s) that evidence it, or mark a gap. Show the map with the CV.
2. **Seniority calibration:** state the advertised level and pitch headline, summary and top bullets to it.
3. **Exact title** in the headline wherever truthful.
4. The top third of page 1 explicitly answers the advert's top three requirements, using its wording.
5. Every must-have appears at least once as a full XYZ bullet, not only as a competency keyword.
6. The cover letter evidences the same top three requirements in the same order.

Output: the map, the seniority line, and a one-line verdict on whether every must-have is evidenced in the top third of page 1.

## NHS and Civil Service

The employer's own format may replace or supplement the CV. Follow the advert exactly, including word and character limits; ask for any limit not stated.

- **NHS Jobs / Trac:** map the supporting statement point by point to the person specification, essential criteria first then desirable, using the criterion wording as signposts so shortlisters can tick each one. Reflect NHS Constitution values only where genuinely evidenced.
- **Civil Service Success Profiles:** behaviour statements in STAR (Situation, Task, Action, Result), weighted towards Action and Result, within the limit (commonly 250 words). Personal statements map to the essential criteria and are pitched to the grade (EO, HEO, SEO, Grade 7). Use DDaT Capability Framework language for digital, data and technology roles.
