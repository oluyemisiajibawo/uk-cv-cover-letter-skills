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
