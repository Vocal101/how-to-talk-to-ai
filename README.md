# How to Talk to AI

An offline prompt library for Codex and Claude Code. Search 91 prompts across nine categories, save your own, or combine a few instructions into a single message.

**[Read the pinned general-purpose prompt](ultimate-prompt.txt)** · **[Get the offline app](How%20to%20Talk%20to%20AI.html)**

To use the app, follow the file link above, choose **Download raw file** on GitHub, then open the downloaded HTML file in a modern browser. Everything the app needs is in that one file. The links under **Guide & sources** open external pages when you choose them.

![Prompt Bank with the general-purpose prompt pinned above the library](preview.png)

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

The editable source is in `src`. To rebuild with Node.js, run `npm ci` and then `npm run build`. The build checks prompt IDs and references, embeds fonts, icons and application code in the HTML, and exports the pinned prompt as plain text. Keep built-in prompt IDs stable so existing favorites, edits and stacks survive future builds. Credits and license notices are in **Settings & backup**.
