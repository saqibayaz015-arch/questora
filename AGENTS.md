<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Questora site rules
- Every page renders inside `PageShell` (wired once in `src/routes/__root.tsx`); pages return only their title and cards, built from the helpers in `src/components/site/PageShell.tsx`. Why: the header, curved background and footer must stay identical site-wide.
- The site is static: forms and searches show an inline "not connected yet" note (`ComingSoonNote`) instead of calling a backend. Why: the user asked for a static clone only.
- State tiles and state pages read from `src/data/states.ts` and `src/data/places.json`; listings never include personal names or phone numbers. Why: only place-level directory data belongs in a static build.
- Images the site shows (state tiles, logo) are real files under `public/images/` referenced by plain paths like `/images/states/<slug>.jpg`, never `.asset.json` pointers or `/__l5e/` URLs. Why: the site is deployed on Vercel from GitHub, where Lovable's asset CDN paths do not exist.
