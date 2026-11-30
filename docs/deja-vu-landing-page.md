---
title: "Deja Vu for Obsidian: find what you've written about before"
description: "A free Obsidian plugin that shows, as you type, the sentences from across your vault that say something similar, with context. Runs locally, with no API key, and nothing leaves your device."
slug: deja-vu
---

<!--
NOTES FOR THE PAGE BUILDER (not page content)

- Each "##" section is one band of the page, in order. The first section is the hero.
- Primary CTA:   "Get it on GitHub"   → https://github.com/JHenzi/obsidian-deja-vu
- Secondary CTA: "Install in Obsidian" → https://community.obsidian.md/plugins/deja-vu
- Media (hotlink from GitHub, or copy into the site's assets):
    Demo GIF (800px, 3.4 MB, loops):  https://raw.githubusercontent.com/JHenzi/obsidian-deja-vu/main/docs/demo.gif
    Demo MP4 (1280px, 0.8 MB, silent): https://raw.githubusercontent.com/JHenzi/obsidian-deja-vu/main/docs/demo.mp4
    Screenshot (1615×827):            https://raw.githubusercontent.com/JHenzi/obsidian-deja-vu/main/docs/screenshot.png
  The MP4 suits a hero <video autoplay muted loop playsinline>, with the GIF as fallback.
- Status: listed in Obsidian's Community Plugins directory (review passed, 1.0.2):
  https://community.obsidian.md/plugins/deja-vu
- Keep the spelling "Deja Vu" (no accents) everywhere so people can find it by search.
-->

# Deja Vu

## Find what you've written about before.

You've thought this before. Maybe you wrote it in a daily note months ago, halfway down a project page, or in different words entirely. **Deja Vu** is a free plugin for [Obsidian](https://obsidian.md) that brings those sentences back while you write.

As you type, a side panel shows the sentences from across your vault that say something similar to the one your cursor is in, each with the lines around it.

**[Get it on GitHub](https://github.com/JHenzi/obsidian-deja-vu)** · [Install in Obsidian](https://community.obsidian.md/plugins/deja-vu)

![Deja Vu showing similar sentences from the vault while typing in Obsidian](https://raw.githubusercontent.com/JHenzi/obsidian-deja-vu/main/docs/demo.gif)

## Why sentences, not notes

Most "related notes" tools compare whole notes. That works when a note is about one thing, but real notes aren't. A daily note covers errands, ideas and worries all at once. The thought you need is often one line in a note that's otherwise about something else.

Deja Vu indexes every sentence on its own. It finds *the line*, not just the file, and shows it highlighted in context so you can tell what you were thinking at the time.

## Matches meaning, not keywords

Search finds the words you type. Deja Vu finds what you *meant*.

> You write: "I can't keep track of everything"
>
> Deja Vu finds: "too many open loops are wearing me down"

The two sentences share no words, but they say the same thing. A small language model turns each sentence into a fingerprint of its meaning, and Deja Vu shows you the closest ones.

## How it works

1. **Install it from Community Plugins.** The first time it runs, Deja Vu downloads a small model (about 23 MB) and indexes your vault, newest notes first. On a laptop that's roughly 40 sentences a second, so a vault of 30,000 sentences takes about ten minutes, once.
2. **Write.** Click into any sentence, or just keep typing. The panel updates as you go, starting once your sentence has three words. If you're still mid-sentence, it matches what you've written so far.
3. **Use what comes back.** Each match shows a similarity score, the note it's from, how long ago that note changed, and the sentences around it.
   - **Open** jumps straight to that sentence in its note.
   - **Context** expands the surrounding text.
   - **Insert link** adds a link to that note at your cursor.
4. **Keep writing.** After the first run, only the sentences you change are re-indexed, so it stays fast and current.

![The Deja Vu panel: each match shows a score, note name, age and surrounding sentences, with Open, Context and Insert link buttons](https://raw.githubusercontent.com/JHenzi/obsidian-deja-vu/main/docs/screenshot.png)

## Linking that respects your writing

**Insert link** never overwrites what you wrote:

- **Nothing selected:** a link goes in at your cursor.
- **A few words selected:** those words become the link text, like `[[That Old Note|the words you selected]]`.
- **Whole lines or paragraphs selected:** a footnote marker goes at the end of your selection, and the link goes at the bottom of the note, along with the matching sentence. Your paragraph stays clean.

One undo removes it.

## Private by design

- **Runs on your computer.** The model runs inside Obsidian itself. There's no server, no account and no API key.
- **Nothing leaves your device.** Your notes are never uploaded, and the plugin has no telemetry or analytics. Its only network request is the one-time model download from Hugging Face.
- **Your index stays with your vault.** It's stored in the plugin's folder. If you sync or back up your `.obsidian` folder, keep in mind the index contains the text of your indexed sentences.

## Who it's for

- **Journalers** who want past entries to come back on their own instead of sitting unread.
- **Second-brain and Zettelkasten builders** looking for connections they didn't know to search for.
- **Researchers and writers** who keep re-deriving the same idea and want to build on the earlier version instead.
- **Anyone with a big vault** who has ever thought "I know I wrote about this somewhere."

## Install

**From Obsidian (easiest):**

1. Open **Settings → Community plugins → Browse**.
2. Search for **Deja Vu**, then select **Install** and **Enable**.
3. Open the panel from the quote icon in the ribbon, or run the command **Deja Vu: Open panel**.

You can also open the [Deja Vu page in the plugin directory](https://community.obsidian.md/plugins/deja-vu).

**Manual install:** download `main.js`, `manifest.json` and `styles.css` from the [latest release](https://github.com/JHenzi/obsidian-deja-vu/releases/latest), put them in `.obsidian/plugins/deja-vu/` in your vault, and enable **Deja Vu** under Community plugins.

Deja Vu works on the desktop app only (macOS, Windows and Linux).

## Settings

Most people never need to change anything, but you can adjust:

| Setting | Default | What it does |
| --- | --- | --- |
| Minimum words | 4 | Sentences shorter than this aren't indexed. |
| Results | 20 | How many matches to show. |
| Minimum similarity | 0.35 | Raise it for tighter matches, lower it for looser ones. |
| Context sentences | 1 | How many sentences to show around each match. |
| Include current note | Off | Also show matches from the note you're editing. |
| Excluded folders | None | Skip folders such as templates or archives. |

## FAQ

**Does it use ChatGPT, OpenAI or another AI service?**
No. It uses a small open embedding model (all-MiniLM-L6-v2) that runs on your own machine. It doesn't generate text. It only measures how similar sentences are.

**Do I need Ollama, Python or a GPU?**
No. Everything runs inside Obsidian on a single CPU thread. You don't install anything else.

**Will it slow Obsidian down?**
The first index runs in the background, newest notes first, so recent material is searchable right away. After that, updates are tiny: only the sentences you change are re-processed.

**How much space does the index take?**
Roughly half a kilobyte per sentence. A vault with 30,000 sentences uses about 15 MB.

**What gets indexed?**
The prose in your Markdown notes. Deja Vu strips Markdown formatting first: links, list markers, checkboxes and task dates. It skips frontmatter, code blocks and tables.

**Does it work on mobile?**
Not yet. It's desktop only for now.

**Is it free?**
Yes. It's free and open source under the MIT license.

## Under the hood

For the curious:

- **Model:** [all-MiniLM-L6-v2](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2), 8-bit quantized, producing 384-dimension sentence embeddings.
- **Runtime:** [transformers.js](https://github.com/huggingface/transformers.js) on ONNX Runtime Web (WebAssembly), running in a background worker so typing never stutters.
- **Index:** vectors are normalized and stored as 8-bit integers with one scale factor each. Search compares your sentence against every indexed sentence directly, which takes milliseconds even across tens of thousands of sentences.
- **Incremental by design:** when a note changes, sentences whose text didn't change keep their existing vectors, and only new or edited sentences are embedded.

## This is version 1.0, and feedback is welcome

Deja Vu just launched, and it will get better with real-world use. If a match surprised you (good or bad), it felt slow on your vault, or you want something it doesn't do yet, please [open an issue on GitHub](https://github.com/JHenzi/obsidian-deja-vu/issues). Every report helps shape the next version.

## Get Deja Vu

Free, open source and private. Install it once, keep writing, and let your past notes come back to you.

**[Get it on GitHub](https://github.com/JHenzi/obsidian-deja-vu)** · [Install in Obsidian](https://community.obsidian.md/plugins/deja-vu) · [Report an issue](https://github.com/JHenzi/obsidian-deja-vu/issues)

<sub>Deja Vu is an independent project and isn't affiliated with Obsidian. Built with transformers.js (Apache-2.0), ONNX Runtime (MIT) and all-MiniLM-L6-v2 (Apache-2.0).</sub>
