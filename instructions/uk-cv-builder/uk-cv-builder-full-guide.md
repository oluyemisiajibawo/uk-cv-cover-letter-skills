# uk-cv-builder - full guide

Single-file version of the uk-cv-builder skill, for assistants that take knowledge files (ChatGPT, Gemini, Copilot, Projects).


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

<!-- from references/example-cv-data.md -->
# Example CV data for build_cv.js

A fictional example of the JSON that `scripts/build_cv.js` reads. Copy the block below into a file named `cv.json`, replace every value with the real candidate's facts, then run:

```
node scripts/build_cv.js cv.json Firstname_Lastname_CV_Role.docx
```

Optional keys: links, competencies, achievements, education, certifications, skills, publications, projects. Omit a key to leave that section out. `achievements` is shown only for its shape; leave it out for early-career CVs where it would repeat the experience bullets. Keys starting with "_" are ignored.

```json
{
  "name": "Jordan Ellis",
  "headline": "Data Analyst | Microsoft Certified: Power BI Data Analyst Associate (PL-300) | BSc Mathematics",
  "contact": "Manchester, UK | 07700 900123 | jordan.ellis@example.com",
  "links": [
    "https://www.linkedin.com/in/jordan-ellis-example"
  ],
  "summary": "PL-300 certified Data Analyst with 4+ years building Power BI dashboards, SQL and Python reporting automation and data quality checks in the regulated housing sector. Cut a monthly KPI report from 3 days to 4 hours through automation, and cleaned data for 18,000 homes ahead of a CRM migration. Turns data into clear reporting for non-technical managers and operational teams.",
  "competencies": [
    "SQL",
    "Power BI and DAX",
    "Data Modelling",
    "Data Quality Checks",
    "Reporting Automation",
    "Python (pandas)",
    "Stakeholder Engagement",
    "KPI Dashboards",
    "Data Cleansing and Migration",
    "Excel Reporting"
  ],
  "achievements": [
    "Automated the monthly KPI report with SQL and Python, cutting preparation time from 3 days to 4 hours each month."
  ],
  "experience": [
    {
      "title": "Data Analyst",
      "org": "Northbridge Housing Group",
      "location": "Manchester, UK",
      "dates": "March 2023 - Present",
      "bullets": [
        "Automated the monthly KPI report using SQL and Python, cutting preparation time from 3 days to 4 hours and freeing analyst time for deeper analysis.",
        "Built and maintain Power BI dashboards for repairs performance, used by 12 managers to monitor KPIs and target operational improvements.",
        "Cleaned and validated tenant data for 18,000 homes ahead of a CRM migration, resolving errors before go-live so the new system started from an accurate dataset.",
        "Carry out data quality checks on the housing management system, keeping the data behind repairs and KPI reporting reliable for managers.",
        "Work with housing officers on void property reporting, turning the data into regular reports for the teams managing empty homes."
      ]
    },
    {
      "title": "Reporting Assistant",
      "org": "Pennine Retail Ltd",
      "location": "Bolton, UK",
      "dates": "July 2021 - February 2023",
      "bullets": [
        "Produced weekly Excel sales reports covering 40 stores, giving regional managers a consistent view of store performance.",
        "Contributed to building a stock forecasting model for the retail business, supporting stock planning across the store estate.",
        "Answered ad hoc data requests from regional managers, turning their questions into clear, accurate figures for decisions."
      ]
    }
  ],
  "education": [
    "BSc Mathematics, University of Leeds - 2:1"
  ],
  "certifications": [
    "Microsoft Certified: Power BI Data Analyst Associate (PL-300) - Microsoft",
    "Google Data Analytics Professional Certificate - Google"
  ],
  "skills": {
    "Data and Reporting": "SQL, Power BI, DAX, Excel",
    "Programming": "Python (pandas), Git",
    "Platforms": "Azure Data Factory (basic)",
    "Methods": "Data modelling, data quality checks, report automation, KPI dashboards"
  }
}
```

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
| Job title match | 15 | Advert's exact title in the headline, supported by a held title at that level. If the title isn't held, a skills-based headline with the advert's key terms scores up to 10: never claim an unheld title to gain points |
| Section parsing | 15 | Standard headings, single-column body, no text boxes, headers/footers, images or field codes |
| Contact and links | 10 | Name, phone, email, town and full-URL hyperlinks in the body, unbroken |
| Dates and structure | 10 | Every role has title, organisation, location and "Month YYYY - Month YYYY"; reverse chronological |
| Keyword placement | 10 | Top 6-8 keywords appear in summary or competencies and again in experience bullets |
| File hygiene | 5 | .docx (plus .pdf/.txt for Workday), A4, standard font, plain • bullets, extracted text verified |

## 2. Quality score (100)

| Component | Pts | Full marks when |
|---|---|---|
| Quantified impact | 25 | 70%+ of experience bullets (and every Key Achievement, if used) carry a genuine metric |
| Relevance of top content | 20 | First two bullets of each role (and Key Achievement 1, if used) map to the advert's top requirements |
| Summary power statement | 15 | Opens with who/what/why-for-this-role, mirrors advert language, 3-4 lines, no filler |
| Writing quality | 15 | XYZ structure, strong verbs, no banned words, no stubs, UK English, no em-dashes |
| Seniority calibration | 10 | Budget, team, stakeholder and scale pitched to the advertised level |
| Layout and page fill | 10 | Meets the page target for the candidate's career (one full page early career; two pages with page two past halfway for experienced), no padding, consistent formatting |
| Credibility | 5 | Fact-check pass done: every claim, tool and figure traceable to the candidate's material; nothing invented |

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
8. Most recent role is the strongest section (recruiters spend ~70% of the scan there)? For a thin role, real content only; flag it and ask rather than padding.

**Step 3 - Impact**
9. Every bullet starts with a strong verb (no "Responsible for", "Helped", "Worked on")?
10. 70%+ of bullets (and every Key Achievement, if used) carry a genuine number?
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
19. Top third of page 1 alone (headline, summary, competencies, and Key Achievement 1 if used) answers "why this person for this role"?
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

**Honesty in statements:** every sentence about what the candidate did must trace to their CV or what they've told you. Statements tempt padding ("managed the full lifecycle from business case to closure", "worked in Agile environments") because each criterion seems to need a full paragraph. Where evidence for a criterion is thin, say so plainly and offer the nearest transferable evidence ("I haven't worked in a clinical setting; at the council I explained technical changes to councillors and service managers"), then ask the candidate whether they have more. A short, honest answer to a criterion scores better at interview than a padded one.

- **NHS Jobs / Trac:** map the supporting statement point by point to the person specification, essential criteria first then desirable, using the criterion wording as signposts so shortlisters can tick each one. Reflect NHS Constitution values only where genuinely evidenced.
- **Civil Service Success Profiles:** behaviour statements in STAR (Situation, Task, Action, Result), weighted towards Action and Result, within the limit (commonly 250 words). Personal statements map to the essential criteria and are pitched to the grade (EO, HEO, SEO, Grade 7). Use DDaT Capability Framework language for digital, data and technology roles.

---

<!-- from scripts/build_cv.js (run with node if you can execute code) -->
```javascript
#!/usr/bin/env node
// Build an ATS-safe UK CV (.docx) from a JSON file, to the uk-cv-builder default design.
// Usage: node build_cv.js cv.json out.docx      (needs: npm install docx)
// JSON shape: see references/example-cv-data.md. Keys starting with "_" are ignored.
const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, AlignmentType, LevelFormat, ExternalHyperlink,
  BorderStyle, Table, TableRow, TableCell, WidthType } = require('docx');

const [, , inPath, outPath] = process.argv;
if (!inPath || !outPath) { console.error('Usage: node build_cv.js cv.json out.docx'); process.exit(1); }
const cv = JSON.parse(fs.readFileSync(inPath, 'utf8'));

const NAVY = '1F3864', GREY = '404040', F = 'Calibri';
const t = (x, o = {}) => new TextRun({ text: x, font: F, size: 21, ...o });
const P = ch => new Paragraph({ alignment: AlignmentType.JUSTIFIED, spacing: { after: 60, line: 252 }, children: Array.isArray(ch) ? ch : [t(ch)] });
const H = x => new Paragraph({ spacing: { before: 160, after: 80 }, keepNext: true,
  border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: NAVY, space: 1 } },
  children: [new TextRun({ text: x.toUpperCase(), font: F, size: 23, bold: true, color: NAVY })] });
const B = x => new Paragraph({ numbering: { reference: 'b', level: 0 }, alignment: AlignmentType.JUSTIFIED,
  spacing: { after: 40, line: 252 }, children: Array.isArray(x) ? x : [t(x)] });
const link = u => new ExternalHyperlink({ link: u, children: [new TextRun({ text: u, font: F, size: 19, color: NAVY, underline: {} })] });
const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const nb = { top: none, bottom: none, left: none, right: none };

const W = 9860, half = W / 2;
const compTable = items => {
  const rows = [];
  for (let i = 0; i < items.length; i += 2) {
    const cell = x => new TableCell({ width: { size: half, type: WidthType.DXA }, borders: nb, children: x ? [B(x)] : [new Paragraph('')] });
    rows.push(new TableRow({ children: [cell(items[i]), cell(items[i + 1])] }));
  }
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [half, half],
    borders: { ...nb, insideHorizontal: none, insideVertical: none }, rows });
};

const kids = [
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 20 }, children: [new TextRun({ text: cv.name, font: F, size: 36, bold: true, color: NAVY })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 20 }, children: [t(cv.headline, { bold: true, size: 22 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [t(cv.contact, { size: 19, color: GREY })] }),
];
if (cv.links && cv.links.length) {
  const ch = [];
  cv.links.forEach((u, i) => { if (i) ch.push(new TextRun({ text: ' | ', font: F, size: 19, color: GREY })); ch.push(link(u)); });
  kids.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: ch }));
}
kids.push(H('Professional Summary'), P(cv.summary));
if (cv.competencies) kids.push(H('Core Competencies'), compTable(cv.competencies));
if (cv.achievements) { kids.push(H('Key Achievements')); cv.achievements.forEach(a => kids.push(B(a))); }
kids.push(H('Professional Experience'));
for (const r of cv.experience) {
  kids.push(new Paragraph({ spacing: { before: 120, after: 0 }, keepNext: true,
    children: [t(`${r.title} | ${r.org}`, { bold: true }), t(`  |  ${r.location}  |  ${r.dates}`)] }));
  if (r.intro) kids.push(new Paragraph({ alignment: AlignmentType.JUSTIFIED, spacing: { after: 40 }, keepNext: true, children: [t(r.intro, { color: GREY, size: 20 })] }));
  r.bullets.forEach(b => kids.push(B(b)));
}
const list = (title, items) => { if (items && items.length) { kids.push(H(title)); items.forEach(i => kids.push(B(i))); } };
list('Education', cv.education);
list('Certifications', cv.certifications);
if (cv.skills) { kids.push(H('Technical Skills')); for (const [k, v] of Object.entries(cv.skills)) kids.push(P([t(k + ': ', { bold: true }), t(v)])); }
list('Publications', cv.publications);
list('Projects', cv.projects);

const doc = new Document({
  numbering: { config: [{ reference: 'b', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
    style: { run: { font: F }, paragraph: { indent: { left: 284, hanging: 284 } } } }] }] },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1020, bottom: 1020, left: 1020, right: 1020 } } }, children: kids }],
});
Packer.toBuffer(doc).then(b => { fs.writeFileSync(outPath, b); console.log('Wrote', outPath); });
```
