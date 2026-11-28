# Gemini skills

Gemini won't load a skill that contains script files, so this folder has Gemini-ready zips:

- `uk-cv-builder.zip` - the CV skill without its two helper scripts (all rules and references included)
- `uk-cover-letter.zip` - the cover letter skill (it has no scripts, so it's identical to the main version)

**Install:** gemini.google.com > Skills > Create > Upload, then upload each zip.

**Use:** start a chat, type `/` and pick the skill (for example `/uk-cv-builder`), then paste your CV and the job advert. If the reply doesn't end with a report (PAGE TARGET, ATS SCORE, FACT-CHECK TABLE), the skill didn't load.
