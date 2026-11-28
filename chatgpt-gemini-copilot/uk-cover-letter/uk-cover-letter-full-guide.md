# uk-cover-letter - full guide

Single-file version of the uk-cover-letter skill, for assistants that take knowledge files (ChatGPT, Gemini, Copilot, Projects).


# UK Cover Letter

Writes one letter for one role. A strong UK cover letter proves fit against the advert's top requirements with specific, verifiable evidence, sounds like a real person, and never contradicts the CV it travels with.

**Never invent.** Every figure, tool, title and claim comes from the candidate's CV, profile or something they confirm in conversation. If the CV-builder skill's Candidate Profile exists, use it as the source of truth. If you have no source material, ask for the CV first.

## Before writing

1. **Read the advert.** Note the exact role title and reference number, the organisation, the named team or function, the top 3-5 requirements, the values or mission language, and any instructions (word limit, format, named contact).
2. **Find one specific, verifiable reason** for this organisation: a named programme, a recent development, a stated value, its mission. Take it from the advert, the user, or the organisation's own website (search if available). "A leading organisation" is not a reason.
3. **Pick the evidence:** for each top requirement, one real achievement from the candidate's material, ideally with a figure. Expand the story behind a CV bullet rather than repeating it word for word.
4. **Recipient:** if the advert names a contact, use them. If not, ask whether the candidate knows the name before defaulting to "Dear Hiring Manager".
5. **Choose the style** (ask if unclear; default to Detailed for senior/professional roles, Concise when the employer asks for brevity or the role is entry level):

| Style | Length | Use when |
|---|---|---|
| **Detailed narrative** | 550-650 words, 8-9 paragraphs, 1-2 A4 pages | Professional, senior, technical or infrastructure roles where depth of evidence wins |
| **Concise** | 250-400 words, one A4 page | Employer asks for brevity, high-volume roles, entry-level, or the user prefers it |

For NHS supporting statements or Civil Service behaviours, see `references/public-sector.md` instead.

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
   - Would a hiring manager want to open the CV after reading it?
3. **Hiring-manager quick scan:** would they interview (Yes/No/Maybe and why), single biggest doubt, how to address it.
4. **Advert keywords covered**, and any high-priority keyword deliberately left for the CV.

If the uk-cv-builder skill and a code tool are available, `scripts/check_cv_text.py` there also lints letter text for em-dashes, banned words and US spellings.


---

<!-- from references/public-sector.md -->
# UK public sector statements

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
