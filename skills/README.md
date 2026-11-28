# Coding tools (Claude Code, OpenAI Codex, Gemini CLI, GitHub Copilot, Cursor)

These are standard Agent Skills folders. Install with:

```
npx skills add oluyemisiajibawo/uk-cv-cover-letter-skills
```

or copy `uk-cv-builder/` and `uk-cover-letter/` into your tool's skills folder (often `~/.claude/skills/`, `~/.codex/skills/` or `<project>/.agents/skills/`).

`uk-cv-builder/scripts/build_cv.js` builds the Word CV from JSON (`node build_cv.js cv.json out.docx`); `check_cv_text.py` lints CV or letter text for banned phrases, US spellings and broken links.
