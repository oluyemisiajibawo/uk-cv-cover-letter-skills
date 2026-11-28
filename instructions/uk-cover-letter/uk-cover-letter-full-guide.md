# uk-cover-letter - full guide

Single-file version of the uk-cover-letter skill, for assistants that take knowledge files (ChatGPT, Gemini, Copilot, Projects).


# UK Cover Letter

Writes one letter for one role. A strong UK cover letter proves fit against the advert's top requirements with specific, verifiable evidence, sounds like a real person, and never contradicts the CV it travels with.

**Never invent.** Every figure, tool, title and claim comes from the candidate's CV, profile or something they confirm in conversation. If the CV-builder skill's Candidate Profile exists, use it as the source of truth. If you have no source material, ask for the CV first.

## Non-negotiables (read these first)

Testing showed that letters and statements drift further from the facts than CVs do, because prose invites elaboration: "managed the full lifecycle from business case to closure", "worked in Agile environments", "these projects required data modelling". Then the self-check says "fully consistent with CV: Yes". These rules stop that.

1. **Every sentence about what the candidate did must trace to their CV or their own words.** Expanding the story behind a bullet means explaining context and impact the candidate gave you, not adding steps, methods or responsibilities they didn't mention.
2. **Never claim something the CV or its report treated as a gap.** If data modelling had no evidence on the CV, the letter can't say "these projects required data modelling".
3. **Keep qualifiers exactly:** "Azure Data Factory (basic)", "Splunk (training)", "AgilePM Foundation certificate" (not "Agile experience").
4. **Use the CV's improved wording, not the old weak original.** Banned words apply to letters too: no "responsible for", "helped", "worked closely", "proven track record", "passionate".
5. **Thin evidence is stated, not padded.** For a criterion the candidate barely meets, give the nearest honest evidence and say it plainly ("I haven't worked in a clinical setting, but..."), then ask the candidate in "Please confirm or change" whether they have more.
6. **Feelings and motives go in [CONFIRM: ...] brackets**, every one, including short phrases like "I am excited by" (see below).
7. **No source or citation links, file names or platform labels in the letter text.** Strip anything the assistant adds, so the candidate can paste the letter as it is.
8. **Treat the CV you're given as the candidate's own.** Don't ask whether it's real. **If the user says the advert asks for something, check the advert before answering**, and say so if it doesn't.
9. **No inflation words** unless the source uses them: one budget is not "budgets" or "multi-million-pound budgets"; a project is not a "programme" or "major transformation"; "supported" is not "accountable for". Avoid stock clauses like "ensuring effective governance, stakeholder engagement and supplier management throughout" or "continued to develop strong commercial skills": they add claims without evidence.
10. **No file names.** Take the organisation and role from the advert's text, never from an attachment's file name.
11. **Final banned-phrase scan** before delivery: responsible for, helped, worked closely, worked on, assisted, proven track record, successfully (as filler), passionate, leverage, robust, dynamic, foster, delve, spearheaded, facilitated, orchestrated, seamless, synergy, cutting-edge, fast-paced, results-driven, team player, em-dashes (—). Rewrite every hit.

## Before writing

1. **Read the advert.** Note the exact role title and reference number, the organisation, the named team or function, the top 3-5 requirements, the values or mission language, and any instructions (word limit, format, named contact).
2. **Find one specific, verifiable reason** for this organisation: a named programme, a recent development, a stated value, its mission. Take it from the advert, the user, or the organisation's own website (search if available). "A leading organisation" is not a reason. Restating the job description back to them is not a reason either; if you can't find something specific, ask the candidate why they want this employer.
3. **Write the Evidence List first:** for each top requirement (or each criterion in a statement), the real facts from the candidate's material that answer it, quoted with their numbers and qualifiers, or "gap" if there are none. Draft only from this list. "Expanding the story" means context the candidate gave you (why the work mattered, what changed), not new steps, methods or outcomes.
4. **Recipient:** if the advert names a contact, use them. If not, ask whether the candidate knows the name. If you go ahead without an answer, use "Dear Hiring Manager" and say in the checks that a named contact would be better.
5. **Choose the style** (ask if unclear; default to Detailed for senior/professional roles, Concise when the employer asks for brevity or the role is entry level):

| Style | Length | Use when |
|---|---|---|
| **Detailed narrative** | 550-650 words, 8-9 paragraphs, 1-2 A4 pages | Professional, senior, technical or infrastructure roles where depth of evidence wins |
| **Concise** | 250-400 words, one A4 page | Employer asks for brevity, high-volume roles, entry-level, or the user prefers it |

## Padding: what it looks like and how to fix it

Real examples from test runs with a fictional candidate. The core fact was true each time; the bold clause was invented:

| Source said | Padded (wrong) | Fixed |
|---|---|---|
| "Led migration of 140 servers to Azure, budget £3.2M, delivered 2 weeks early" | "…delivered two weeks early **while ensuring effective governance, stakeholder engagement and supplier management throughout**" | "…delivered two weeks ahead of schedule" |
| "Managed 3 suppliers including the Azure partner" | "…**ensuring contractual deliverables, timescales and objectives were met. I monitored performance and maintained effective relationships**" | "I managed three suppliers, including our Azure delivery partner" |
| "Delivered new housing repairs system for 22,000 homes" | "…**required detailed planning, stakeholder engagement and successful delivery of business benefits**" (benefits was a known gap) | "I delivered a new housing repairs system for 22,000 council homes" |
| "Ran the PMO reporting for 9 IT projects" | "I **oversee** PMO reporting… **ensuring progress, risks and dependencies are monitored**" | "I run PMO reporting for nine IT projects, reporting monthly to the IT Steering Committee" |
| "Worked with service managers and councillors" | "…**translating technical information into clear business-focused updates**" | "I worked with service managers and councillors throughout delivery" |
| One £3.2M budget | "I have managed **multi-million-pound budgets**" | "I managed the £3.2M Azure migration budget" |

**The test:** delete the clause. If the sentence still says everything the candidate told you, the clause was padding. In a statement, a short true answer to a criterion plus a question for the candidate beats a padded paragraph.

**But don't strip the letter bare.** You may use the advert's vocabulary where it means the same thing, combine related true facts, explain why a result mattered when the candidate said so, and connect each fact to the advert's requirement ("This is the same kind of automation your advert describes"). Linking a true fact to the advert is fine; adding a new fact is not.

## NHS, council and Civil Service statements

These are scored criterion by criterion by a shortlister with a checklist, so structure matters more than flow:

- **One section per criterion, in the advert's order: all essential (E1, E2...) first, then desirable (D1, D2...).** Start each with the criterion as a signpost, for example "**E5 - Ability to communicate with clinical and non-clinical staff**", or as a lead-in sentence if the form doesn't allow headings. Never merge criteria into general paragraphs.
- **For each criterion:** the best real evidence from the CV, with figures, in 2-5 sentences. Specific beats long.
- **When a criterion isn't directly met, say so in one honest sentence, then give the nearest transferable evidence.** For example: "I have not worked in a clinical setting. At Westvale Council I explained system changes to service managers and councillors, and I would apply the same approach with clinical staff." Then list it under "Please confirm or change" in case the candidate has more.
- **A certificate shows knowledge, not experience.** "AgilePM Foundation gives me knowledge of Agile principles" is honest; "I have worked in Agile environments" is not, unless the candidate said so.
- **Respect the word or character limit exactly** and state the count.
- **Civil Service behaviours:** STAR (Situation, Task, Action, Result), weighted towards Action and Result, within the limit (often 250 words each), pitched to the grade.
- The evidence table, [CONFIRM] brackets and banned-phrase scan all apply.

More detail: `references/public-sector.md`.

## Detailed narrative structure (in this order)

1. **Opening.** Name the exact role and organisation in the first sentence. Then years of experience, the three or four disciplines the role asks for, matching sectors or environments, and one line on why this organisation or programme matters.
2. **What attracts me.** "What particularly attracts me to this role is..." - name the role's purpose in the employer's own terms, often as a "not simply X, but Y" contrast. Then a one-sentence summary of matching experience.
3. **Main evidence.** The candidate's strongest role: scale, then two or three verified achievements with figures that map to the advert's core duties.
4. **Sector relevance.** "My [sector] experience is particularly relevant to [organisation]." The evidence closest to the employer's industry.
5. **Second capability area.** Usually finance, stakeholders or operations, with verified figures.
6. **Current role.** How the candidate is applying this now, with results, tied to the named team or function in the advert.
7. **Technical and qualifications.** Tools, methods, certifications and degrees that the advert calls for, and how they help.
8. **Motivation.** Link the organisation's current stage or challenge to what the candidate would help with.
9. **Close.** Thank them, and welcome the chance to discuss how experience in four or five of the advert's themes could contribute.

Paragraphs 3 onwards each carry at least one verified figure (£, %, count or scale).

## Concise structure

1. **Opening (2-3 lines):** the exact role (and reference) plus a power statement mirroring the CV summary - who, what, why this role. Don't open with "I am writing to apply for".
2. **Why this organisation (2-3 lines):** the one specific, verifiable reason.
3. **Evidence (1-2 short paragraphs):** the top two or three requirements, each answered with one XYZ-style evidence point (what was achieved, how it was measured, how it was done).
4. **Close (2-3 lines):** what the candidate would bring in the first months, availability for interview, a confident call to action. No "I hope", nothing apologetic.

## Format

- Top of letter: the same name and contact block as the CV (same font, full-URL hyperlinks) so the two read as one package. Detailed style goes straight to the salutation; Concise style adds a UK date ("9 October 2026") beneath the contact block.
- Plain prose paragraphs only: no bullets, bold, headings or tables in the body.
- **Salutation and sign-off pairing (UK):** named recipient "Dear Ms Patel" (no full stop after the title) → "Yours sincerely". "Dear Hiring Manager" → "Yours sincerely". "Dear Sir or Madam" → "Yours faithfully". Never "To whom it may concern".
- Files: .docx plus a .pdf of the same letter, named `Firstname_Lastname_Cover_Letter_[Role]_[Organisation]`. If you can run code or have a document tool, build the files; if not, output the letter as clean text ready to paste into Word or Google Docs.

## Voice

- First person, warm and confident, full sentences that read naturally aloud.
- Mirror the advert's own words for duties, team names and values in each paragraph, so it reads as written for this one role.
- UK English, active voice, no em-dashes, no banned words (results-driven, leverage, robust, dynamic, foster, delve, spearheaded, passionate about, etc.).
- Every letter is fresh. Reuse structure and voice, never stock paragraphs. If the user provides a model letter, copy its structure, not its sentences or figures.
- Right to work, visa or sponsorship wording only if the candidate explicitly supplies it. Career gaps, sector changes or relocation only if asked, briefly and positively.
- Never contradict the CV on titles, dates, figures or credentials. If a figure in an old letter differs from the CV, the confirmed CV figure wins; flag the difference.

## Claims about the candidate's motives (mark for confirmation)

A good letter needs some first-person statements that no CV contains: what attracts the candidate, what they enjoy, why this sector matters to them, what they plan to do in the first months. You may draft these, because the letter would be flat without them, but they are your guesses about a real person, and a hiring manager may ask about them at interview.

So in the version you show the candidate, put each such sentence in square brackets with a marker, for example: "[CONFIRM: That is the part of analysis I enjoy most: making data useful to the people who act on it.]" Then list them under **Please confirm or change** in the checks. Remove the brackets only once the candidate agrees or rewrites them. If you are building a file and the candidate isn't there to confirm, keep these sentences few and modest, and still list them.

The same applies to any factual detail you couldn't trace to the CV or the candidate's own words: remove it, or bracket it and ask.

## Checks to deliver with every letter

1. **Word count** of the body.
2. **Scan check**, Yes/No with a fix for every No:
   - Exact role named in the first line?
   - One specific, verifiable reason for this organisation?
   - Top two or three requirements each evidenced, with numbers where genuine?
   - Fully consistent with the CV?
   - Within the chosen style's length, no filler?
   - Salutation and sign-off correctly paired?
   - Clear call to action?
   - Follows the chosen style's paragraph order?
   - Every figure and fact traceable to the CV or the candidate's own words, and every motive statement marked for confirmation?
   - Would a hiring manager want to open the CV after reading it?
3. **Hiring-manager quick scan:** would they interview (Yes/No/Maybe and why), single biggest doubt, how to address it.
4. **Advert keywords covered**, and any high-priority keyword deliberately left for the CV.
5. **Please confirm or change:** every bracketed motive or unverified statement, so the candidate can approve or rewrite it before sending.
6. **Evidence check table**, one row per factual sentence about the candidate, checked **clause by clause** (a sentence is only Traceable if every clause is; group sentences that rest on the same CV line):

| Letter sentence (short) | Source in CV or candidate's words | Status |
|---|---|---|
| Automated KPI report, 3 days to 4 hours | CV bullet 2, current role | Traceable |
| "projects required data modelling" | none (CV gap) | Removed |

Every row needs a source or is removed before delivery. Answer the scan-check items "Fully consistent with the CV" and "Every fact traceable" from this table, not from memory: they are only "Yes" if every row is traceable.

Deliver all six parts every time, for letters **and** statements; don't drop the hiring-manager scan, the keyword list or the evidence table.

If the uk-cv-builder skill and a code tool are available, `scripts/check_cv_text.py` there also lints letter text for em-dashes, banned words and US spellings.

---

<!-- from references/public-sector.md -->
# UK public sector statements

**Honesty first:** statements invite padding because each criterion seems to need a full paragraph. Every sentence about the candidate must trace to their CV or their own words: no added lifecycle stages, methods, frameworks or responsibilities. Where evidence for a criterion is thin, say so and give the nearest honest evidence, then list it under "Please confirm or change" so the candidate can add more. A certificate is not experience: AgilePM Foundation shows knowledge of Agile, not delivery in Agile teams, unless the candidate says so.

Follow the advert's instructions exactly, including word and character limits. Ask for any limit not stated rather than guessing.

## NHS Jobs / Trac - supporting information

- Map the statement point by point to the person specification: **essential criteria first, then desirable.**
- Use each criterion's wording as a signpost (a short lead-in sentence or, where the form allows, a heading) so shortlisters can tick each one off.
- Evidence each criterion with a specific example and outcome; numbers where genuine.
- Reflect NHS Constitution values (working together for patients, respect and dignity, commitment to quality of care, compassion, improving lives, everyone counts) only where the candidate genuinely evidences them.
- Note the Agenda for Change band and pitch scope to it.

## Civil Service - Success Profiles

- **Behaviour statements:** STAR (Situation, Task, Action, Result), weighted towards Action and Result - roughly 10/10/60/20. Commonly 250 words each; respect the stated limit exactly.
- Use "I" not "we"; show the candidate's own decisions.
- **Personal statements:** map to the essential criteria in the advert, in order, and pitch to the grade (AO, EO, HEO, SEO, Grade 7, Grade 6).
- For digital, data and technology roles, use DDaT Capability Framework language where it truthfully fits.

## Local councils and other criteria-scored forms

Treat like NHS: criterion by criterion, in the order listed, with signposting and evidence for each. Where an "attach your CV" route is offered, make the cover letter answer the same top three criteria in the same order as the CV's top third.
