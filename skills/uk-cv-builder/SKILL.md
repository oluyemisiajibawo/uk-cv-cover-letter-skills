---
name: uk-cv-builder
description: Build and tailor ATS-safe, two-page UK CVs to a specific job advert, with honest XYZ-style bullets, a power-statement summary, calculated ATS and quality scores, a JD match report and a recruiter 6-second scan audit. Use this skill whenever someone wants a CV or resume written, rewritten, tailored, scored, reviewed or made ATS-friendly for a UK job, pastes a job description alongside their CV, mentions Workday, NHS Jobs, Civil Service or council applications, or asks "will my CV get past the ATS" - even if they don't say "skill" or "CV builder".
---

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
