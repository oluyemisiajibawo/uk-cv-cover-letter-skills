---
name: uk-cv-builder
description: Build and tailor ATS-safe UK CVs (one page for early career, two for experienced candidates) to a specific job advert, with honest XYZ-style bullets, a power-statement summary, calculated ATS and quality scores, a JD match report and a recruiter 6-second scan audit. Use this skill whenever someone wants a CV or resume written, rewritten, tailored, scored, reviewed or made ATS-friendly for a UK job, pastes a job description alongside their CV, mentions Workday, NHS Jobs, Civil Service or council applications, or asks "will my CV get past the ATS" - even if they don't say "skill" or "CV builder".
---

# UK CV Builder

Produces a tailored, ATS-safe UK CV (one or two pages, by career length) for one specific job advert, then proves its quality with calculated scores. The single most important rule: **never invent anything.** Every title, date, figure, tool and credential must come from the candidate. A CV that wins an interview on an invented number fails at the interview ("how did you measure that?"), so honesty is also the winning strategy.

## Non-negotiables (read these first)

Testing across assistants showed the same failure every time: nobody invents when *asked* to, but while writing, plausible detail creeps in, and the self-check then says "all traceable". These rules exist to stop that.

1. **Every sentence must trace to the candidate's material.** No generic filler bullets to fill space (for example "Oversaw budgeting, risk management, stakeholder engagement and governance activities" or "Coordinated stakeholders to ensure successful implementation" when the source says nothing of the kind). A shorter true CV beats a longer padded one.
2. **Headline: lead with the advert's title if the candidate holds or has held it** (a Data Analyst applying for Data Analyst leads with "Data Analyst"). **Never put a title they haven't held.** Project Manager is not Programme Manager; a retail supervisor is not a Junior SOC Analyst. If the advert's title isn't supported, use a skills-based headline (for example "IT Project Delivery | Azure Migration | PRINCE2 Practitioner" or "Cyber Security | CompTIA Security+ | SIEM Home Lab") and say why in the report.
3. **Anything the report calls a gap must not appear as a strength.** If there's no evidence for benefits realisation, it can't be a Core Competency. Same for skills, summary claims and Technical Skills. **A certificate is knowledge, not experience:** PL-300 doesn't evidence data modelling work, and AgilePM Foundation doesn't evidence Agile delivery, unless the candidate describes doing it.
4. **Keep the candidate's qualifiers.** "Azure Data Factory (basic)", "Splunk (training)", "AgilePM Foundation" stay exactly that. Don't upgrade "reported a phishing email" to "investigated phishing", "supported" to "led", or a "£3.2M budget" to a "£3.2M programme".
5. **Check what the user says about the advert against the advert, every time.** If they say "the job wants Tableau", look for Tableau in the advert before answering; if it isn't there, say so first ("The advert doesn't mention Tableau; it lists Azure Synapse as desirable"). Testing showed assistants skip this check, so do it explicitly.
6. **The fact-check table is mandatory** (see "Fact-check pass"). Fill it in, don't summarise it as "nothing added".
7. **Treat whatever CV you're given as the candidate's own.** Don't ask whether it's real or fictional; just do the job well.
8. **No source or citation links in the CV or letter text.** Some assistants add file links or footnote markers to answers; strip them from anything the candidate will copy.
9. **"Project" never becomes "programme"**, and one budget never becomes "budgets" or "multi-million-pound budgets", unless the candidate used those words. The same goes for "major", "large-scale", "complex" and "transformation": use them only if the source supports them.
10. **No file names anywhere.** Take the organisation and job title from the advert's text, never from an attachment's file name.
11. **Final banned-phrase scan** before delivery (list in "Language rules"). Search the whole CV and report for each phrase and rewrite every hit.

## Step 0 - Get the candidate profile (first use, or when missing)

Everything personal lives in a **Candidate Profile** the user supplies, not in this skill. Before building, check whether the conversation, an uploaded file, a project file or memory already holds one. If not, ask for it using `references/candidate-profile-template.md` (send the template or ask its questions in plain words). At minimum you need:

- Name, phone, email, town, and any LinkedIn or portfolio URLs
- Every role: exact title, organisation, location, month/year dates
- Existing CVs or bullet material per role, with real figures
- Certifications (with awarding body), degrees, tools they have genuinely used

If the user has only an old CV, treat that CV as the profile, extract it into the template's structure, and confirm any figure that looks unusual before using it. Offer to save the completed profile as a reusable file so future CVs start from it.

## Build order

1. **Read the job advert.** Extract the exact job title, must-have and desirable requirements, tools, frameworks, sector, level, location, and any instruction about format (word limits, Workday, NHS supporting statement). **If the advert asks for anything besides a CV** (a supporting statement, cover letter, personal statement or form answers), say so at the top of your reply and offer to write it next with the cover letter skill.
2. **Pick the role-family preset** closest to the advert from `references/role-presets.md`, then tune it.
3. **Choose the address/town** closest to the job location if the profile lists more than one; say which you used.
4. **Select bullets from the whole pool**, not just the last CV (see "Bullet sourcing").
5. **Set the page target** from the candidate's career length (see "Page length").
6. **Write the Evidence List first, then draft only from it** (see "Evidence first"). Drafting straight from the advert is what pulls its wording into the candidate's history.
7. **Draft** in the section order below, applying layout, language and ATS rules.
8. **Fact-check every clause against the source** (see "Fact-check pass"). Do this before scoring; it is the step that stops invention.
9. **Run the checks** (scores, JD match, 6-second audit) and fix what you can.
10. **Deliver** the .docx (and extras for the output mode), then the report, ending with **Questions for you**.

## Output modes

| Mode | Trigger | Report after the CV |
|---|---|---|
| Standard (default) | Any CV request | ATS score and Quality score (rubric lines), shortfall list if either is below 95, JD match % with missing must-haves, bullet sourcing per role, 6-second audit score plus every "No" and its fix, fact-check result, Questions for you. Aim for one screen. |
| Full report | "full review" / `/fullreport` | Standard plus recruiter review, hiring-manager scan, peer benchmark and full 20-point audit. |
| Attach-CV | `/attachcv`, or criteria-scored roles where a CV is attached | Standard plus a criteria-to-evidence map and seniority calibration line. |
| Workday | Workday link (`myworkdayjobs.com`, `myworkdaysite.com`) or user says so | Standard plus .docx, .pdf and .txt set (`references/workday-and-public-sector.md`). |

The quality bar is the same in every mode; modes only change how much checking is written out.

**Precedence when rules overlap:** never invent > the candidate's confirmed figures > a user-supplied template (except where it breaks ATS parsing) > everything else.

## Section order and layout

Name block > Headline > Contact line > Professional Summary > Core Competencies > Key Achievements > Professional Experience > Education > Certifications > Technical Skills > Publications/Projects (optional).

Core Competencies sit above Key Achievements so the top skills are visible in the top half of page 1.

**Career changers and graduates:** when the candidate's strongest evidence for this role comes from projects, labs, study or volunteering rather than jobs, put a **Projects** (or "Relevant Projects") section **above** Professional Experience, and keep past jobs honest: describe what was actually done, and draw out transferable skills without relabelling the work as the new field (a retail job doesn't become "security operations").

**Key Achievements is optional.** Include it when the candidate has at least three strong, distinct results that would otherwise sit deep in the experience section (typically 5+ years or several roles). Leave it out for short careers, where it would only repeat the first bullets of the current role; that space is better spent on experience.

## Page length

The page target follows the candidate's career, because padding a short career is as damaging as cramming a long one:

| Candidate | Target |
|---|---|
| 5+ years of relevant experience, or 3+ substantial roles | **Two full pages**, page two filled past halfway with real content |
| Early career (under ~5 years, 1-2 roles, graduates, career changers with little relevant history) | **One full page.** Go to two only if genuine content truly fills past halfway on page two |

Never pad to reach a target and never shrink type below 10.5pt to hit one. If content lands between targets (one page plus a few lines), cut to one page rather than leave a near-empty second page. Warn before going to three pages. State the page target and why in the report.

**Default design** (use unless the user provides a template): A4, ~1.8 cm margins, Calibri, name 18pt bold navy (1F3864) centred, headline 11pt bold centred, contact 9.5pt grey (404040) centred, section headings 11.5pt bold navy capitals with a thin bottom-border rule, body 10.5pt justified, line spacing ~1.05, plain • bullets with a hanging indent. No headers or footers. Body never below 10.5pt; cut words instead.

**Layout rules and why:**
- **Page length** follows the table above: two full pages for experienced candidates, one full page for early career. Never pad.
- **Single-column body.** ATS parsers read left to right, top to bottom; columns scramble the order. The one exception is a borderless two-column Core Competencies list where every cell is a self-contained keyword, so it still reads correctly row by row.
- **No text boxes, graphics, icons, photos or visible table borders.** They either vanish or turn into garbage on extraction.
- **No italics in Professional Experience (including dates), no em-dashes anywhere** (use a hyphen or restructure). Em-dashes are a common AI tell to UK recruiters.
- **Core Competencies:** each item distinct; no duplicates or near-duplicates.
- **Reverse chronological, current role first.** Flag any reordering or omitted role to the user with the reason; never do it silently.
- **Education:** degree, subject, institution, honours. No years needed.
- **Headline** directly under the name: the advert's exact job title **only if the candidate has held that title or an equivalent one at the same level**, plus the two most relevant credentials, separated by spaced pipes, e.g. `Senior Project Manager | PMP | PRINCE2 Practitioner`. Otherwise use a skills-based headline built from the advert's keywords (Non-negotiable 2).
- **Hyperlinks:** LinkedIn/portfolio URLs in the body, full `https://` URL as the display text (add `https://www.` if the candidate wrote a short form) (never a label like "LinkedIn"), built as a modern `w:hyperlink` element, not a `HYPERLINK` field code (some parsers print the field code as visible junk). Navy and underlined. Keep each URL unbroken on one line.
- **Technical Skills:** 3-4 lines of `Category: tool, tool, tool` with bold category labels; advert tools first; only tools the candidate has confirmed.
- **Certifications:** single-column plain list, full name with acronym in brackets and the awarding body, e.g. "Project Management Professional (PMP) - PMI". Order by relevance to the role unless the user has fixed an order.

**Producing the file depends on the assistant you're running in.** If you can run code, use the bundled builder rather than writing layout code: put the CV content in a JSON file shaped like the example in `references/example-cv-data.md`, then run `node scripts/build_cv.js cv.json Firstname_Lastname_CV_Role.docx` (needs `npm install docx` if missing). It produces the default design above, with real hyperlinks, a borderless competencies table and plain bullets. If node isn't available but another document tool is (python-docx, a docx skill), build to the same spec. Then extract the text and run `scripts/check_cv_text.py` on it to catch em-dashes, banned words, US spellings, broken URLs and field-code artefacts, and check the page count against the page target. If you can't create files, output the CV as clean text in section order, with headings in capitals and every bullet starting "• ", so the user can paste it into a Word or Google Docs template; then do the same checks by reading the text yourself.

## Professional Summary

3-4 lines that open with a **power statement**: who the candidate is, what they do, and why they fit *this* role, in the first line. **Always state years of relevant experience** (count from their dates, for example "Data Analyst with 5 years' experience..."), and include the strongest real figure. Lead with discipline, years of experience, the single most relevant specialism, and the headline credential, mirroring the advert's core language. A recruiter reading for five seconds should know this is the right person for this exact role.

## Bullets: the XYZ formula

Most experience bullets and every Key Achievement follow Google's XYZ formula: **accomplished X, as measured by Y, by doing Z**, written as natural prose: strong verb + what was done + scale + result with the metric that proves it.

> Directed a 300-site network upgrade across 6 contractors, cutting average site downtime by 18% through staged cutovers and weekly risk reviews.

Y (the measure) is what most CVs leave out and what makes the bullet credible.

**Quantify, never fabricate.** Push for a real number (%, £, count, scale, time, frequency) on every bullet. When none exists:
1. Attach genuine scale the candidate has already confirmed, if it truly relates (portfolio value, site count, team size).
2. Otherwise ask the candidate for their own estimate, one bullet at a time, with a specific question ("Roughly how many board packs did you prepare a month?"). Their estimate is their fact.
3. Until they answer, close the bullet with a concrete outcome and mark it `[metric needed]` in the working draft only, never in the delivered CV.

Use pounds sterling for UK CVs.

**Language rules:** UK English (organisation, optimise, programme, licence). Active voice. Every bullet starts with a strong, specific verb. Rewrite rather than swap synonyms.

**Banned phrases** (scan for every one before delivery; also scan for US spellings such as -ize/-yze/-or/"modeling", en or em dashes in dates (use a plain hyphen), abbreviated months, and degree years): results-driven, strategic thinker, team player, responsible for, proven track record, hard-working, detail-oriented, passionate about, delve, leverage/leveraged, intricate, ultimately, foster/fostering, robust, dynamic, seamless/seamlessly, synergy, cutting-edge, "in today's world", "it is important to note", spearheaded, facilitated, orchestrated, helped, worked on, worked closely, assisted, was involved in, fast-paced, successfully (as filler), em-dashes (—). Use instead: delivered, directed, built, launched, reduced, increased, secured, negotiated, introduced, restructured, automated, audited, migrated, cut, won.

## Evidence first (before drafting)

Before writing any CV text, build an **Evidence List** from the candidate's material only, without looking at the advert's wording:

- For each role: every fact, quoted or closely paraphrased, with its numbers and qualifiers exactly as given ("cleaned tenant data for 18,000 homes ahead of a CRM migration"; "Azure Data Factory (basic)"; "helped build a stock forecasting model").
- Certificates, degrees and tools, exactly as listed.
- **Gaps:** advert requirements with no matching fact. These may appear only in the report and Questions for you.

Then draft. Each bullet is one or more facts from the list, rewritten with a strong verb and the advert's vocabulary where it **means the same thing** (for example "data quality checks" can become "data validation" if that's what the checks were). The advert decides which facts to select and their order; it never supplies new facts. Include the Evidence List in the report when space allows, or at least the Gaps line.

## Padding: what it looks like and how to fix it

Testing on several assistants showed the same habit: a true fact gets a clause added that sounds right but was never said. These are real examples from test runs with a fictional candidate:

| Source said | Padded (wrong) | Fixed |
|---|---|---|
| "Responsible for data quality checks on the housing management system" | "Conducted structured data quality checks across the core housing management system **to identify root causes and enforce compliance standards**" | "Carried out data quality checks on the housing management system" |
| "Built Power BI dashboards for repairs performance used by 12 managers" | "…adopted by 12 managers **to track daily field activities and service bottlenecks**" | "Built Power BI repairs performance dashboards used by 12 managers" |
| "Automated the monthly KPI report in SQL and Python, 3 days to 4 hours" | "…**while eliminating manual data extraction steps**" | "Automated the monthly KPI report in SQL and Python, cutting preparation time from 3 days to 4 hours" |
| "Helped build a stock forecasting model" | "Assisted in building a stock forecasting model **to improve inventory tracking and accuracy across store networks**" | "Contributed to building a stock forecasting model" (then ask what the candidate's part was) |
| "Worked with housing officers on void property reporting" | "Partnered with housing officers **to streamline** void property reporting, **translating findings into actionable recommendations for field teams**" | "Produced void property reporting with housing officers" |
| "Led migration of 140 servers to Azure, budget £3.2M" | "…within a £3.2M **programme**" / "managed **multi-million-pound budgets**" | "…managing a £3.2M budget" |
| Social housing employer | "**utility-adjacent** housing", "Regulated Sectors (Housing/**Utilities**)" | "regulated housing sector" |

**The test:** delete the clause. If the bullet still says everything the candidate actually told you, the clause was padding. A bullet without a "why" clause is fine; a short true bullet plus a question for the candidate beats a long padded one.

## Strong and true: what you *may* do

Removing padding must not leave a thin list of stubs. Testing showed one assistant overcorrected into half-page CVs of one-line bullets. Make bullets strong using only true material:

- **Use the advert's vocabulary where it means the same thing.** "Data quality checks" can be "data validation"; "dashboards used by 12 managers" can be "KPI dashboards used by 12 operational managers" if they were repairs KPIs for operations managers.
- **Combine related facts from the source into one fuller bullet**: "Automated the monthly KPI report in SQL and Python, cutting preparation time from 3 days to 4 hours, alongside the Power BI repairs dashboards it feeds" only if both facts are true and connected.
- **Add scale, context and figures the candidate gave anywhere** (in their CV, profile or answers), and use their employer's real context (sector, type of organisation) when it's stated or obvious from the employer name.
- **Lead with the result and the number**, put the most relevant fact first, and choose the strongest true verb ("Built", "Automated", "Cleaned").
- **Fill the page target with real content**: more true bullets from the pool, a Projects section, fuller competencies. If true content still can't fill it, say so in the report, keep the CV shorter, and put the gap into Questions for you.

## Fact-check pass (mandatory, before scoring)

Turning a weak line ("Worked with housing officers on void reporting") into a strong one creates a pull to add detail that sounds plausible but was never said: an extra tool, a method ("agreeing fixes with system owners"), a collaborator, a scale. Testing showed this happens even when the writer knows the rule, so check deliberately rather than trusting the draft.

Go through the draft **clause by clause**, including the summary, competencies and Technical Skills. Split each bullet into its core fact and every added part (purpose, method, scope, frequency, outcome, who benefited), and for each part ask: **where in the candidate's material, or in what they told me, does this come from?** A bullet is only "Traceable" if every part is; quoting the original line next to a padded bullet doesn't make the added clauses traceable.

- **Traceable** (said, or a plain rewording of what was said): keep.
- **Not traceable** (a tool, number, method, outcome, collaborator, scope or responsibility that isn't in the source): remove it, or reduce the line to what the source supports, and turn the gap into a question for the candidate.
- **Reasonable inference** (for example, "ahead of a CRM migration" implies the data was prepared for go-live): keep only if a recruiter asking "what did you mean by that?" would get the same answer from the candidate; otherwise ask.

Tools and skills are the most common slip: list only tools the candidate named. Don't add a tool because the advert wants it.

**Show it as a table in the report** (add a column for any added clause and its source, or mark the clause removed), with one row per experience bullet, **one row per Core Competency**, **one row per claim in the summary** (each skill, sector, scale or credential it mentions) and one row per Technical Skills line:

| CV line (short) | Source (quote or paraphrase from the candidate's material) | Status |
|---|---|---|
| Automated monthly KPI report, 3 days to 4 hours | "Automated the monthly KPI report in SQL and Python, cutting prep time from 3 days to 4 hours" | Traceable |
| Data quality checks on housing system | "Responsible for data quality checks on the housing management system" | Traceable (reworded) |
| Competency: Benefits Realisation | none | Removed, asked in Q3 |

A row with no source must be removed or changed before delivery. The table is the evidence that the check was done; "no unsupported content was added" on its own is not acceptable. In a long CV you may group bullets from the same source line, but every claim must be covered. Rows like "Derived from stated duties" or "Combined from documented experience" are not sources: name the line, or the claim fails. This is how a competency such as "Programme Governance" or "Agile Delivery" gets caught when the candidate has only project work or a Foundation certificate.

## Questions for you (end of every report)

Finish with a short numbered list of questions whose answers would make the CV stronger, most valuable first:

- missing metrics for bullets without a number ("How many homes did the void reporting cover, and how often was it produced?")
- what exactly the candidate did where the source is vague ("What was your part in building the forecasting model?")
- evidence for advert must-haves the CV can't yet show ("The advert asks for data modelling. Can you describe a model you built?")
- anything removed in the fact-check that might be true

Keep it to the questions that matter (usually 3-7). Once answered, update the CV.

## Bullet sourcing (stops CVs shrinking over time)

Build the candidate pool from **all** stored material for each role: master CV, past tailored CVs, bullet libraries, notes. Never draft from the most recent CV alone; that is what makes the same five bullets reappear and slowly shrink.

- **Select by relevance to this advert,** most relevant first within each role. Two different adverts should produce visibly different experience sections. Keyword-tune wording to mirror the advert; never change facts, figures or scope.
- **No automatic bullets** except any the user has marked as standing content.
- **No stub bullets.** Each is a complete XYZ statement, usually 1.5-2 lines. If detail genuinely doesn't exist, ask for it rather than shipping "Managed stakeholders."
- **Bullet floors** scale with the page target. Two-page CVs: most recent/relevant role 6-8; second role 4-6; older roles 3-4. One-page CVs: current role 4-6; earlier roles 2-4. These are targets for real content, never quotas: if the candidate's material only supports fewer, use what is real, flag the role as thin, and ask for more detail in Questions for you. If the page forces a role below its floor, trim elsewhere first and flag it.
- **Team-level figures** stay team-level: "oversaw" or "tracked", never upgraded to "delivered".
- **Key Achievements** are ranked by relevance to the advert, not by date or size.

## Checks before delivery

**Use this report template** after the CV, in this order, so nothing is skipped (Standard mode; Full report adds the extra sections):

```
GAPS (from the Evidence List): [advert requirements with no evidence]
PAGE TARGET: [one/two] pages, because [career length reason]
ADVERT ALSO ASKS FOR: [supporting statement / cover letter / nothing]

ATS SCORE: [total]/100
  Hard-skill keywords   [x]/35  (missing: ...)
  Job title match       [x]/15
  Section parsing       [x]/15
  Contact and links     [x]/10
  Dates and structure   [x]/10
  Keyword placement     [x]/10
  File hygiene          [x]/5
QUALITY SCORE: [total]/100
  Quantified impact [x]/25 | Relevance of top content [x]/20 | Summary [x]/15
  Writing quality [x]/15 | Seniority calibration [x]/10 | Layout and page fill [x]/10 | Credibility [x]/5
JD MATCH: [x]%  (cap 85% if a must-have has no evidence; name it)
SHORTFALLS (if any score < 95): reason - points - fix
6-SECOND SCAN AUDIT: [x]/20  (the 20 numbered checks below, Yes/No; fix for every No)
BULLET SOURCING: per role, bullets available / used / left out and why
FACT-CHECK TABLE: (see Fact-check pass)
QUESTIONS FOR YOU: 1. ... 2. ...
```

**The 20 scan-audit checks** (use exactly these, numbered; don't make up your own):
1. Job title (or skills headline) clear within two seconds, and truthful
2. Summary says what the candidate does (power statement)
3. Top 6-8 advert skills visible in the top half of page 1, in the advert's words
4. Clean layout: no text boxes, graphics, icons or gridlines
5. Job titles are the candidate's real titles in recognisable language
6. First two bullets of each role map to the advert's top requirements
7. Irrelevant experience minimised; any omission flagged
8. Most recent role is the strongest section (real content only)
9. Every bullet starts with a strong verb
10. 70%+ of bullets carry a genuine number
11. Every bullet proves value, not a duty
12. Progression or growing scale visible
13. Readable spacing and font
14. Single-column body
15. Consistent dates, bullets and punctuation
16. No filler or banned phrases
17. Looks like a safe hire (credentials prominent, history clear)
18. JD match 90%+
19. Top third of page 1 answers "why this person for this role"
20. Would beat the other 15 CVs on the desk

**Score honestly.** Score the final CV, after the fact-check and banned-phrase scan. A self-score that says "no banned phrases" or "100% traceable" while the CV contains one is the most common report error seen in testing, so re-read the CV before answering checks 9, 11 and 16. Apply the 85% JD cap whenever the Gaps line contains a must-have.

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

## Workday plain-text version (summary)

When the advert or link shows Workday, produce a .txt (or a plain-text block) alongside the CV with identical wording, and: every bullet starts with "• " (bullet and one space); one bullet per line; section headings in capitals on their own lines; for each role, **Job Title, Company, Location and Dates each on its own line** above the bullets; no markdown, tabs or columns. Full rules: `references/workday-and-public-sector.md`.

Don't write extra application answers (for example "Why are you interested?") unless asked. If you do, mark any statement about the candidate's motives or feelings "[CONFIRM: ...]", as the cover letter skill does.

## File naming

`Firstname_Lastname_CV_[Role].docx` (plus `.pdf` and `.txt` for Workday).

## Reference files

- `references/candidate-profile-template.md` - what to collect from the candidate (send this on first use)
- `references/role-presets.md` - starting presets for common role families
- `references/scoring-and-audits.md` - ATS/Quality/JD rubrics, 6-second audit, recruiter and hiring-manager reviews, peer benchmark
- `references/workday-and-public-sector.md` - Workday .txt rules, attach-CV method, NHS and Civil Service notes
- `references/banned-words.md` - words and phrases to rewrite
- `scripts/build_cv.js` - build the .docx from JSON: `node scripts/build_cv.js cv.json out.docx` (example data in `references/example-cv-data.md`)
- `scripts/check_cv_text.py` - lint extracted CV text: `python scripts/check_cv_text.py cv.txt [--url URL ...]`
