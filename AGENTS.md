## 5. Manual Steps & External Dashboard Handoff (CRITICAL)
You do NOT have direct browser access to external cloud dashboards (Supabase, Render, Vercel, Google AI Studio, or DNS providers). Whenever a task requires an action outside the local codebase, you MUST:
1. **Never pretend** you executed external dashboard actions.
2. **Pause and output a clear "ACTION REQUIRED FROM USER" checklist** at the end of your response before moving to the next coding step.
3. **Specify exact UI navigation paths, exact names, and copy-pasteable values** (e.g., exact SQL file path to run, exact Storage bucket name `course-materials` and public/private setting, exact environment variable names for Render vs. Vercel, and exact Build/Start commands).
4. **Provide a verification step** so the user knows the manual setup succeeded before prompting you to continue.
