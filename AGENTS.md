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

- The SOTHERMA SAFE kiosk runs as the original vanilla app: markup in src/lib/kiosk-markup.ts, logic and styles in public/safe/ loaded by src/routes/kiosk.tsx. Why: faithful Replit migration; data stays in the tablet browser (localStorage) by design.
- Landing page lives at / (src/routes/index.tsx); the kiosk moved to /kiosk. Why: landing added in front of the migrated kiosk.
- Landing presentation lives in src/components/amaniq/; the photographic hero and interactive solution are separate components. Why: isolate media and tab state from routing.
- ProjectTitle is an accessible temporary title, not the licensed React Bits Mesh Lettering component. Why: the Pro registry requires licensed source access.
