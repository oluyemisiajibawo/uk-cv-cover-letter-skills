# UK CV and Cover Letter Skills

AI skills that write **tailored, ATS-safe UK CVs and cover letters** for a specific job advert, then score them, without inventing anything. They work in **Claude, ChatGPT, Gemini and Microsoft Copilot**, and in coding tools such as **OpenAI Codex, Gemini CLI, GitHub Copilot and Cursor**.

Built on the open [Agent Skills](https://agentskills.io) format. MIT licence, free to use.

## Pick your app

| You use | Folder | In short |
|---|---|---|
| **Claude** | [`claude/`](claude/) | Customize > Skills > Upload each `.skill` file |
| **ChatGPT** | [`chatgpt/`](chatgpt/) | Plugins > upload the plugin zip (or a Custom GPT/Project with `instructions/`) |
| **Gemini** | [`gemini/`](gemini/) | Skills > Create > Upload each zip (Gemini-ready, no scripts) |
| **Microsoft 365 Copilot** | [`copilot/`](copilot/) | New agent > Skills > Upload each zip |
| **Any other AI** (Gems, GPTs, Projects, chat) | [`instructions/`](instructions/) | Paste `INSTRUCTIONS.md`, upload the full guide |
| **Coding tools** | [`skills/`](skills/) | `npx skills add oluyemisiajibawo/uk-cv-cover-letter-skills` |

Each folder has a README with step-by-step setup. Or download everything: **Code > Download ZIP**.

## What the skills do

**uk-cv-builder**
- Tailors a UK CV to one job advert: one page for early career, two for experienced candidates
- Writes from an **Evidence List** of your real facts, then shows a **fact-check table** tracing every line back to your original CV
- Google XYZ bullets and a power-statement summary, without padding
- Calculated ATS score, quality score and job-description match, line by line
- 20-point recruiter 6-second scan audit, and **questions for you** that would make the CV stronger
- Role presets (IT/digital PM, PMO, cyber/GRC, telecoms/energy, data/BI), Workday plain-text version, NHS and Civil Service guidance, UK conventions

**uk-cover-letter**
- One letter per role, evidenced with your real achievements and matched to the CV, with an evidence table
- Detailed (550-650 words) or concise (one page) style; UK salutation and sign-off rules
- NHS supporting statements criterion by criterion, and Civil Service STAR behaviours
- Statements about your motives are marked **[CONFIRM]** so you approve them before sending

## First use

The CV skill asks for your **Candidate Profile** once: contact details, roles and dates, figures you can defend at interview, existing bullets, qualifications and tools. The template is in [`skills/uk-cv-builder/references/candidate-profile-template.md`](skills/uk-cv-builder/references/candidate-profile-template.md). Save it and attach it to future chats.

## Repository layout

```
claude/         .skill files for the Claude app
chatgpt/        plugin zip (both skills) for ChatGPT
gemini/         Gemini-ready zips (no scripts)
copilot/        zips for Microsoft 365 Copilot Agent Builder (also ChatGPT Skills tab)
instructions/   INSTRUCTIONS.md + full guide per skill, for any AI
skills/         the source skill folders (Agent Skills standard)
```

## Honest limits

- Tested with fictional candidates on Microsoft 365 Copilot, Gemini and ChatGPT. AI assistants tend to add plausible-sounding detail as they write; the skills fight this with an evidence list, clause-by-clause fact-checks and real before/after examples, but **always read the fact-check table and answer the Questions for you before sending anything.**
- Apps that can't create files give clean text to paste into Word or Google Docs; the rules still apply.
- The recruiter scan audit is adapted from "Would your CV survive a recruiter's 6-second scan?" by The Introverted Recruiter.

## Licence

MIT - see [LICENSE](LICENSE). Feedback and pull requests welcome.
