# UK CV and Cover Letter Skills

AI skills that write **tailored, ATS-safe UK CVs and cover letters** for a specific job advert, then score them. They work in **Claude, ChatGPT, Gemini, Microsoft Copilot** and coding agents such as **OpenAI Codex, Gemini CLI, GitHub Copilot and Cursor**.

Built on the open [Agent Skills](https://agentskills.io) format.

## What they do

**uk-cv-builder**
- Tailors a two-page UK CV to one job advert, using only facts you supply (it never invents experience or figures)
- Google XYZ bullets ("accomplished X, as measured by Y, by doing Z") and a power-statement summary
- Calculated ATS score, quality score and job-description match, with itemised fixes
- 20-point recruiter 6-second scan audit and optional peer benchmark
- Role presets: IT/digital PM, PMO and project controls, cyber/GRC, telecoms/energy/infrastructure, data/BI
- Workday plain-text version, NHS and Civil Service guidance, UK conventions (no photo, DOB, etc.)

**uk-cover-letter**
- One letter per role, evidenced with your real achievements and matched to the CV
- Detailed (550-650 words) or concise (one page) style
- UK salutation and sign-off rules, scan check and hiring-manager review
- NHS supporting statements and Civil Service STAR behaviours

## Quick start - pick your app

| You use | Folder | Setup |
|---|---|---|
| **Claude** (claude.ai, desktop) | [`claude/`](claude/) | Customize > Skills > + > Create skill > Upload a skill. Upload each `.skill` file (rename to `.zip` if needed). Turn on Settings > Capabilities > Code execution and file creation. |
| **ChatGPT, Gemini, Copilot** | [`chatgpt-gemini-copilot/`](chatgpt-gemini-copilot/) | Make a Custom GPT / Gem / agent. Paste `INSTRUCTIONS.md` into Instructions and upload the matching `-full-guide.md` as Knowledge. One per skill. |
| **Coding agents** (Codex, Gemini CLI, Copilot, Cursor, Claude Code) | [`skills/`](skills/) | `npx skills add oluyemisiajibawo/uk-cv-cover-letter-skills`, or copy each folder into your tool's skills directory. |

Or download everything: **Code > Download ZIP**.

## First use

The CV skill asks for your **Candidate Profile** once: contact details, roles and dates, figures you can defend at interview, existing bullets, qualifications and tools. The template is in [`skills/uk-cv-builder/references/candidate-profile-template.md`](skills/uk-cv-builder/references/candidate-profile-template.md). Save it and attach it to future chats so every CV starts from your verified facts.

## Repository layout

```
claude/                    .skill files for the Claude app
chatgpt-gemini-copilot/    INSTRUCTIONS.md + full guide per skill
skills/                    Agent Skills folders (SKILL.md, references, scripts)
```

## Notes

- No personal data is included; everything personal comes from your own profile.
- Apps that cannot create files output clean text to paste into Word or Google Docs.
- `skills/uk-cv-builder/scripts/check_cv_text.py` lints CV or letter text for em-dashes, banned words, US spellings and broken links.
- The recruiter scan audit is adapted from "Would your CV survive a recruiter's 6-second scan?" by The Introverted Recruiter.

## Licence

MIT - see [LICENSE](LICENSE). Feedback and pull requests welcome.
