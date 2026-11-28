# Microsoft 365 Copilot

Needs a work or school account with Agent Builder.

1. In Copilot, click **New agent**, then **Skip** to get the blank form (Configure tab).
2. **Name:** UK CV and Cover Letter Assistant.
3. **Instructions:** `You help people apply for UK jobs. Use the uk-cv-builder skill for any CV request and the uk-cover-letter skill for any cover letter, supporting statement or personal statement. Follow each skill's rules exactly. Never invent experience, tools, figures, titles or qualifications. Use UK English.`
4. **Skills > + Add > Upload:** upload `uk-cv-builder.zip`, then `uk-cover-letter.zip`.
5. Leave Knowledge empty and click **Create**.

Updating later: remove both skills from the agent and upload the new zips; Copilot doesn't update them by itself.

Personal Copilot without Agent Builder: use the files in `instructions/` and paste `INSTRUCTIONS.md` at the start of a chat.
