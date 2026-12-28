# How to Talk to AI

An offline prompt builder and library for Codex and Claude Code. Describe a task in everyday language, search 92 reusable prompts or explore 128 developer terms.

**[Get the offline app](How%20to%20Talk%20to%20AI.html)** · **[Developer dictionary](DICTIONARY.md)** · **[Website and app audit](ai-slop-audit.txt)** · **[General-purpose prompt](ultimate-prompt.txt)**

To use the app, follow the file link above, choose **Download raw file** on GitHub, then open the downloaded HTML file in a modern browser. Everything the app needs is in that one file. The links under **Guide & sources** open external pages when you choose them.

![Prompt Bank with the general-purpose prompt pinned above the library](preview.png)

## Build a prompt as you type

Type a goal and any constraints in **Prompt builder**. For example, try “I want softer shadows in my game and the metal armor looks like shiny plastic. Keep it running at 60 FPS.”

The builder picks relevant terms and suggests concrete checks. In this example, it combines penumbra, roughness, metalness and frame pacing. You can remove any suggestion or choose **Add term** to search the dictionary.

- **Auto** picks a goal from your wording. Choose **Complete task**, **Review only**, **Plan only** or **Explain** to guide the draft.
- **Independent review** adds a request for a separate reviewer. The builder itself never runs an agent.
- Edit the result directly. **Rebuild** regenerates it from the description. **Undo** can recover the previous draft after a change.
- Select **Copy prompt** or press **Ctrl+Enter** in the builder. **Save** keeps a reusable copy in **My prompts**. An unsaved draft lasts until you reload or close the app.

The builder uses local English phrase matching and the built-in dictionary. It works without an API key and sends no task text to an external service. Check the selected terms and the draft, especially for ambiguous descriptions.

![A game lighting request turned into a prompt with technical checks](builder-preview.png)

## Describe the problem in your own words

Open **Dictionary** and search for a symptom or technical term. Each entry includes a short definition, a request you can copy and further reading. The search uses local keywords and synonyms. No AI account or network connection is needed.

| Try searching for | What to look at |
| --- | --- |
| Floating feet | Foot IK, contact shadows and collider alignment |
| Shiny plastic | Roughness and material inputs |
| Reflections disappearing | Screen-space reflections and fallback probes |
| Missed jumps | Coyote time and input buffering |
| Page jumps | Cumulative Layout Shift |

Select **Demo** on any of ten illustrated entries to change the example with a slider. Choose **Preview** or the title on any entry to inspect the exact instruction. Star it, customize a copy or combine it with a library prompt using **Add to stack**.

![Developer dictionary with topic filters and plain-language examples](dictionary-preview.png)

## Check an AI-built site or app

The **AI slop & vibe coding audit** asks the agent to inspect the rendered product and implementation, test real user journeys with disposable data, and rank findings by impact. It covers generic design choices, unsupported claims, dead controls, error recovery, responsive layout, accessibility, performance and code quality. It asks for evidence before changes and a repeat of the affected checks afterward.

## A quick first run

1. Select **Codex** or **Claude Code**. The switch updates the agent name in prompts, including ones you write.
2. Open the pinned **Ultimate general-purpose prompt** to review its wording. It covers relevant tools, skill discovery, routine decisions, verification and a separate reviewer. Narrow the permissions first if the task involves sensitive material.
3. Choose **Copy** and paste the text after your own request. For a custom combination, use **Add to stack** on individual prompts, then open **Stack** to arrange and preview the message.
4. If no separate reviewer is available, open a fresh conversation with your original brief, the actual result and **Review without editing**.

The app only composes text. Your agent’s available tools, permissions and settings determine what can actually run. It cannot independently enforce a request for read-only access.

## Your library

- Use **New prompt** to add an entry. Write either agent name where you want it to change. Open a prompt to see the complete text, usage note and related reading.
- Use **Add to stack** to combine prompts. Move them with the arrows, then use **Save as prompt** to keep a combination in **My prompts**.
- Use the three-dot menu to edit, duplicate or remove a prompt. You can restore the original wording of a built-in prompt. Archived and deleted prompts stay in **Settings & backup** until restored or permanently deleted.
- Press **/** to search and **Esc** to close a dialog.

## Backups

Keep using the same file and browser profile. Personal changes are saved in browser storage, separate from the HTML file. Before moving the app, clearing data, switching browsers or changing computers, select **Settings & backup → Export backup**. Import that JSON file in the new location. Restoring a backup replaces existing library data after confirmation.

Backups include custom prompts, favorites, the current stack and draft text. They are plain text. Keep secrets out of the library.

## Source

The editable source is in `src`. To rebuild with Node.js, run `npm ci` and then `npm run build`. The build checks IDs and references, embeds fonts, icons and application code in the HTML, and exports the dictionary and two standalone prompts. Keep built-in IDs stable so existing favorites, edits and stacks survive future builds. Credits and license notices are in **Settings & backup**.
