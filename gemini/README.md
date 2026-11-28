# Gemini

Gemini won't load a skill that contains script files, so these zips are Gemini-ready (the CV skill has its two helper scripts removed; every rule is included).

1. On a computer, go to **gemini.google.com** and open **Skills** in the sidebar.
2. Click **Create > Upload** and upload `uk-cv-builder.zip`, then `uk-cover-letter.zip`.
3. In a new chat, type `/` and pick the skill (for example `/uk-cv-builder`), then paste your CV and the job advert.

**Check it loaded:** the reply should end with a report (GAPS, PAGE TARGET, ATS SCORE, FACT-CHECK TABLE, QUESTIONS FOR YOU). If Gemini says it can't run scripts, you've uploaded the wrong zip.

No Skills page? Use a Gem with the files in `instructions/` (Gems are being replaced by skills from November 2026).
