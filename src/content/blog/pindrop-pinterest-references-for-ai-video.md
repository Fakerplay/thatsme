---
title: "My team needed references for AI video, so I built PinDrop"
seoTitle: "PinDrop: Pinterest references for AI video — Shubham Shinde"
description: "PinDrop is a free web tool I built for gathering Pinterest video references for AI video work: paste a public board, preview the clips, download a zip."
slug: pindrop-pinterest-references-for-ai-video
author: Shubham Shinde
category: Creative tools
keywords:
  - Pinterest video references
  - AI video workflow
  - PinDrop
  - creative reference gathering
pubDate: 2026-12-06
readTime: 6 min read
---

My team uses Claude to generate videos, and every one of those videos starts with references. We collect them on Pinterest boards: motion, pacing, colour, the feeling of a shot we want to aim at. The slow part was getting those videos off the board, pin by pin, so we could actually sit with them.

So I built a Pinterest video downloader for that one job. You make a board, paste the board link once, preview the clips and download a zip. The folder becomes reference material in our AI video workflow, never footage to republish. The clips still belong to the people who made them.

It's called PinDrop, and it's a small, free web page: [try PinDrop in your browser](https://pindrop-tan.vercel.app/).

<figure class="journal-media journal-video">
  <video controls playsinline preload="metadata" poster="/assets/pindrop-launch-poster.jpg" width="1080" height="810" aria-label="PinDrop launch video showing a collection of Pinterest video references">
    <source src="/assets/pindrop-launch.mp4" type="video/mp4" />
    Your browser does not support embedded video. <a href="/assets/pindrop-launch.mp4">Watch the PinDrop launch video.</a>
  </video>
  <figcaption>A 15-second look at PinDrop: collect Pinterest video references, preview the clips, and save a zip for a project.</figcaption>
</figure>

## The workflow is the product

The PinDrop page says "Download Pinterest videos. One or a hundred." For my team, the useful version is simpler: one board, one paste.

You can drop in a single pin (`pinterest.com/pin/…`) or a short link (`pin.it/…`), but the path I built it for is a public board. Copy an address like `pinterest.com/username/board-name`, paste it into PinDrop and press **Find videos**. For more than one board, put one link per line, or upload a `.txt` or `.csv` if you already have a list. PinDrop removes duplicates and tells you when a line isn't a Pinterest link.

Then you get a preview grid before anything is saved: thumbnails, titles, duration, and the frame size when it's available. Boards are messy. Some pins are stills, some are the wrong cut, and some looked useful at midnight but don't in daylight. You uncheck those, then download the rest one by one or as a single zip, and drop the folder wherever the team works.

A few details matter once the whole habit is "just paste the board link":

- Pins with more than one clip show up as `1/2`, `2/2` and so on, and the files are named so they don't overwrite each other.
- After a board scan you get a note like "Board name: 12 videos from 40 pins." For long boards PinDrop currently reads the first page only, and it tells you when that happens.
- File names come from the pin title and pin ID, so a shared folder stays searchable instead of turning into a pile of `video(3).mp4`.
- Cmd/Ctrl + Enter submits the list, because once you're in a paste rhythm you shouldn't have to hunt for a button.

## References, not a loot bag

PinDrop only works with public content. There's no login, no account and no way to reach a private board. But a public link isn't a licence.

[Pinterest's terms of service](https://policy.pinterest.com/en/terms-of-service) say that the people who post content keep their rights to it, and its [copyright policy](https://policy.pinterest.com/en/copyright) asks everyone on the platform to respect other people's intellectual property. My team uses the clips to talk about motion, atmosphere, a cut or a colour while we generate something new. A download isn't permission to republish someone else's film or pass it off as ours.

The footer on the PinDrop page says it plainly, and I mean it: download only what you own or have permission to use, and follow each platform's terms.

## How my team uses it

A typical pass looks like this:

1. We make a public Pinterest board of video references for whatever we're generating.
2. Someone copies the board link and pastes it into PinDrop.
3. We preview. This is the step I didn't want to skip. The board is the collection; the preview is where you decide what's actually useful.
4. We download a zip into the project folder and keep those clips open as references while we generate videos with Claude.

I built it preview-first because the alternative, downloading everything and deleting half of it later, is how you fill a disk and still can't find the one shot you wanted to point at.

AI imagery isn't new to my client work. For [Prachyam's film on Lachit Borphukan](/project/lachit/), I made most of the panels with Midjourney and Photoshop's generative fill, and designed the maps by hand. Generated images need direction to look like they belong to one film, and references are the quickest way to give it. PinDrop makes gathering them faster.

## Why it looks the way it does

PinDrop doesn't look like a downloader site from 2014, and that's deliberate. It's a tight single column with [Inter](https://rsms.me/inter/) for reading, [Silkscreen](https://fonts.google.com/specimen/Silkscreen), a pixel typeface, for labels, a pixel pin mark, and a little HUD that says "Insert link", as if the page were an arcade cabinet.

A tool you use in the middle of a project should feel calm and a bit specific, like a well-made studio tool, even if all it does is move files from A to B. There's no signup wall and no onboarding carousel. You insert the link and get on with it.

Under the hood it's a Next.js app on Vercel, and the zip is built right in your browser.

## What it doesn't do

Downloader pages usually promise too much, so here is what PinDrop doesn't do.

It doesn't touch private boards. It isn't an official Pinterest product. It doesn't bulk-grab other people's work for you to republish. On long boards it only reads the first page for now.

It doesn't connect to Claude or any other video generator. It gives you a clean folder of references, and the rights stay with the people who made them.

There's no account history, no cloud folder and no browser extension. If any of those would help how you work, I'd like to hear about it.

## Other small tools I've built with AI

PinDrop is one of a few tools I've designed and built with AI. [Dither Boil](/experiments/dither-tool/) turns an image or a short clip into animated 1-bit grain, and the [3D Diwali greeting](/experiments/happy-diwali-3d-card/) is a scene you can explore and turn into a card. All of them are on the [experiments page](/experiments/).

If you want the longer story of what it's like to finally build the things I imagine, I wrote about that in [What if three wishes were plenty?](/blog/three-wishes/)

## Try it

Make a public board, paste the link, preview, and download a zip. Treat the files as references, because the work on the board is still someone else's.

You can [open PinDrop here](https://pindrop-tan.vercel.app/). If you have feedback, [send me a note](/contact/).
