---
title: "We needed references for AI video, so I built PinDrop"
seoTitle: "I Built PinDrop to Gather Pinterest References for AI Video"
description: "PinDrop is a free tool for Pinterest video references in AI video work. Paste a public board, preview clips, and download a zip — reference use only."
slug: pindrop-pinterest-references-for-ai-video
author: Shubham Shinde
category: Creative tools
keywords:
  - Pinterest video references
  - AI video workflow
  - PinDrop
  - creative reference gathering
pubDate: 2026-12-06
readTime: 5 min read
---

We're using Claude to generate videos, and we all need references. My team collects them on Pinterest boards: motion, pacing, colour, the feeling of a shot we want to aim at. The slow part was getting those videos off the board, pin by pin, so we could actually sit with them.

So I made a Pinterest video downloader. You create a board, paste the board link once, preview the clips, and download a zip. We use that folder as reference material in our AI video workflow, not as footage to republish. The clips still belong to the people who made them.

It's called PinDrop, and it's a small, free page at [pindrop-tan.vercel.app](https://pindrop-tan.vercel.app/).

<figure class="journal-media journal-video">
  <video controls playsinline preload="metadata" poster="/assets/pindrop-launch-poster.jpg" width="1080" height="810" aria-label="PinDrop launch video showing a collection of Pinterest video references">
    <source src="/assets/pindrop-launch.mp4" type="video/mp4" />
    Your browser does not support embedded video. <a href="/assets/pindrop-launch.mp4">Watch the PinDrop launch video.</a>
  </video>
  <figcaption>A 15-second look at PinDrop: collect Pinterest video references, preview the clips, and save a zip for a project.</figcaption>
</figure>

## The workflow is the product

The site says "Download Pinterest videos. One or a hundred." For us, the useful version is simpler: one board, one paste.

You can drop in a single pin (`pinterest.com/pin/…`) or a short link (`pin.it/…`), but the path I built it for is a public board. Copy an address like `pinterest.com/username/board-name`, paste it into PinDrop and hit **Find videos**. If you have more than one board, put one link per line, or upload a `.txt` or `.csv` if you already have a list. It removes duplicates and tells you when a line isn't a Pinterest link.

Then you get a preview grid before anything is saved: thumbnails, titles, duration, and the frame size when it's available. Boards are messy. Some pins are stills, some are the wrong cut, and some looked useful at midnight but don't in daylight. You uncheck those, then download the rest one by one or as a single zip, and drop that folder wherever the team works.

A few details matter once the whole habit is "just paste the board link":

- Pins with more than one clip show up as `1/2`, `2/2` and so on, and the files are named so they don't overwrite each other.
- After a board scan you get a note like "Board name: 12 videos from 40 pins." For long boards PinDrop currently reads the first page only, and it tells you when that happens.
- File names come from the pin title and pin ID, so a shared folder stays searchable instead of turning into a pile of `video(3).mp4`.
- Cmd/Ctrl + Enter submits the list, because once you're in a paste rhythm you shouldn't have to hunt for a button.

## References, not a loot bag

PinDrop only works with public content. There's no login, no account and no way to reach a private board. But a public link isn't a licence.

The clips on a board still belong to their creators. We use them to talk about motion, atmosphere, a cut or a colour while we generate something new. A download isn't permission to republish someone else's film, pass it off as ours, or ignore Pinterest's terms.

The footer on the site says it plainly, and I mean it: download only what you own or have permission to use, and follow each platform's terms.

## How we use it

A typical pass looks like this:

1. We make a public Pinterest board of video references for whatever we're generating.
2. Someone copies the board link and pastes it into PinDrop.
3. We preview. This is the step I didn't want to skip. The board is the collection; the preview is where you decide what's actually useful.
4. We download a zip into the project folder and use those clips as references while we generate videos with Claude.

I built it preview-first because the alternative, downloading everything and deleting half of it later, is how you fill a disk and still can't find the one shot you wanted to point at.

## Why it looks the way it does

PinDrop doesn't look like a downloader site from 2014, and that's on purpose. It's a tight single column with Inter for reading, Silkscreen for labels, a pixel pin mark, and a little HUD that says "Insert link", as if the page were an arcade cabinet.

A tool you use mid-project should feel calm and a bit specific, like a well-made studio tool, even if all it does is move files from A to B. There's no signup wall and no onboarding carousel. You insert the link and get on with it.

Under the hood it's a Next.js app on Vercel, and the zip is built right in your browser.

## What it doesn't do

Downloader pages usually promise too much, so here's what PinDrop doesn't do.

It doesn't touch private boards. It isn't an official Pinterest product. It doesn't bulk-grab other people's work for you to republish. On long boards it only reads the first page for now.

It doesn't connect to Claude or any other video generator. It just gives you a clean folder of references, and the rights stay with the people who made them.

There's no account history, no cloud folder and no browser extension. If any of those would genuinely help how you work, I'd like to hear it.

## Try it

Create a public board, paste the link, preview, and download a zip. Treat the files as references, because the work on the board is still someone else's.

PinDrop is here: [pindrop-tan.vercel.app](https://pindrop-tan.vercel.app/). If you have feedback, you can find me at [studioshubham.vercel.app](https://studioshubham.vercel.app/).
