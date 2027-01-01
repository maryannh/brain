# Brain

Public reference repository for reusable prompts, skills and related reference material, intended for publication through GitHub Pages.

## Repository roles

| Repository | Visibility | Purpose |
| --- | --- | --- |
| [brain](https://github.com/maryannh/brain) | Public | GitHub Pages prompt and skill reference |
| [second-brain](https://github.com/maryannh/second-brain) | Private | Personal knowledge base (authorised access only) |

## Publication boundary

Only material suitable for public distribution belongs here. Personal records, confidential project context, credentials and private knowledge-base content must not be copied into this repository without explicit approval and an appropriate confidentiality review. Keep the two repositories separate.

## GitHub Pages catalogue

The reviewed static site is in the root of `main`: `index.html`, `library.css` and `library.js`. It contains 224 catalogue entries, including 219 copyable prompts and skill invocations. Enable GitHub Pages from `main` and `/(root)` to serve it at https://maryannh.github.io/brain/. Only reviewed public assets should be committed here. The private source index and original source records remain in the separate knowledge base.

Skill prompts identify the actual upstream skill. Thirteen technical skill entries include the unchanged licensed definition with attribution and licence; Delusional Prompts links to its upstream definition with official CLI commands (no verified redistribution licence); Bencho Skill requires paid MCP access with setup instructions and no republished definition; the eight individual Geekout social-media skill prompts and collection reference point to the original guide and ask for its definition if unavailable. The two VBASE landing-page skill references link to the publisher’s free gated bundle and setup instructions; no redistribution licence or Codex-native compatibility has been verified. The three foundational agent skills are independent project-specific skill-creation prompts based on @poteto’s concept and @Voxyz_ai’s three illustrations; they are not original installed skill definitions. Alex Prompter’s 20 illustrated agent concepts are represented by independently written workflow prompts with per-page attribution, proposed cadence and safeguards; no original images or exact prompts republished. EveryApp’s seven directory skills include two development references and five OpenSEO-dependent marketing references, each with an independently written invocation, a pinned upstream source link and the publisher’s GitHub CLI install command. No setup, API calls or deployments have been performed. Matt Van Horn’s December 2026 engineering retrospective is represented by an independent monthly workflow audit prompt, with bounded comparative trials and separate plan review; no original article or setup reproduced. Software Factory is a complete five-part, user-supplied copyable prompt series (Decide, Enforce, Split, Land, Improve) based on Lauren Tan’s foundational concept. These are supplied templates, not her original skill files, and the prompts have not been executed. Each entry includes relevant approval and scope cautions. Emil Kowalski's find-me-a-prompt is represented by an independent, evidence-based read-only selection prompt, with upstream installation references, companion file links and explicit approval gates because the launch version can relax its own read-only rule and commence batch edits. No contributed prompts are reproduced or skill installed; review the launch PR's security discussion. Ponytail is a verified MIT-licensed snapshot of Dietrich Gebert’s core skill at v5.4.0 (including licence notice), with official Codex and Claude Code installation references, links to companion skills and a warning to review executable lifecycle hooks. No skills are installed by the website.

## Building the library

Edit public entries in `src/catalogue.html`. Run `npm ci` and `npm run build`, then commit the generated `index.html` and `library.css` alongside the source. The build renders shadcn/ui New York components from `src/ui` to static HTML and compiles Tailwind CSS. The browser uses locally hosted Roboto Mono and enhances the static filters with bundled React and shadcn/ui Select. Stars are saved to local storage by entry title. Keep titles unique and stable.

## Custom domain

https://slash-help.xyz/ serves the public library from GitHub Pages through the slash-help-prompt-library Worker. Normal content updates only require a Pages publish. Add any new public asset paths to the allowlist in src/domain.mjs and run `npx wrangler deploy` when changing the Worker. Removing this Worker's apex route restores the previous site's underlying custom domain.
