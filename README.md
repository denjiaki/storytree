# StoryTree

A workspace for fiction writers: a manuscript beside a tree of causes, two timelines, and a bank of everybody and everything in the story.

**[Try it in your browser](https://denjiaki.github.io/storytree/)**. Nothing to install and nothing to sign up for.

![A novel as a tree of causes, in StoryTree](preview.png)

This repository holds the showcase: the whole app, running inside a web page with a made-up novel, "The Long Ebb". Around it lies a guide.

- **Show me** operates the app's real controls with a pointer you can watch, and then explains what happened, right where it happened.
- **What's this?** explains whatever you point at.
- When you do something for the first time by yourself, a short message tells you what it was.
- **Tour** goes through the best of it in about six minutes.

## What the app does

- **Story Tree**: why things happen. What the story rests on is underground, and what follows branches out above it. The tree lays itself out from the reasons between events.
- **Manuscript**: an editor that knows who is in the story, with ideas right at the cursor when a writer is stuck.
- **Two timelines**: what happens in the world, and what the reader learns, chapter by chapter.
- **Story bank**: characters, places, customs, laws and notes, each with a standing (canon, speculative or unfinished) and with connections to the others. Characters have pictures, and can be filtered, grouped and sorted by allegiance, species, age, country of origin, time period, or anything else a writer makes up. Claude can look up how old they are, where they come from and the like in the writer's notes, and quotes the line it goes by.
- **Claude**: an AI that answers questions about the story, finds missing reasons and contradictions, and lets characters speak for themselves. It only ever suggests. The writer ticks the changes to keep, and one undo takes them back.
- **Old notes**: Claude reads years of notes and exported chats, sorts them into people, places and events, and keeps the sentence each one rests on. The writer goes through them person by person.
- **The rest of a writer's day**: the draft as a book with pages to turn, a night sky made of the story, a room that sounds of rain, a look back at the year, and export to Word, PDF and e-book.

## How a whole app fits in a static page

StoryTree normally runs on the writer's own computer, as a small server with a SQLite database and an interface in the browser. GitHub Pages has no server, so here everything runs in the page:

| In the app | Here |
| --- | --- |
| React interface | the same code |
| Hono server on Node.js | the same code, called directly instead of over a network |
| `node:sqlite` | SQLite compiled to WebAssembly, in memory |
| PDFs and scanned pages read in worker threads | the same libraries in web workers |
| Claude | played by a script, which gets the questions the real one would get, and answers with what was written beforehand, or with what the story says |

The page may load only what is beside it and connect to nothing else, which a Content-Security-Policy sees to. What a visitor does to a story is gone when the page is closed.

Built with TypeScript, React, React Flow, Tiptap, Hono, SQLite, Vite, and Claude.

## About this repository

It holds the built page. The app's source code is private. The licences of everything that is bundled are in [licenses.txt](licenses.txt).

The novel, its people, its notes and its chats are made up.
