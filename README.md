# Interactive CV — Dr. Abdullah Ali Alasmy Asiri (publishes as Abdullah A. Asiri)

Bilingual (Arabic RTL / English) interactive CV website. Static files only, ready for GitHub Pages.

## Structure
- `index.html` — the interactive website
- `print.html` — printable CV generated from the same data (Print → Save as PDF). Add `?lang=en` for English.
- `data/cv.json` — **all CV content** (profile, experience, education, committees, awards, media, initiatives, contact). Every text field is `{ "ar": "...", "en": "..." }`.
- `data/publications.json` — publication list (one record per paper: title, authors, venue, year, doi, url, apa, topics, firstAuthor, new).
- `assets/` — CSS, JavaScript and images.

## Updating
- New paper: add a record to the top of `data/publications.json` (copy an existing one). Topics: `mri`, `brain-tumor`, `ai`, `spinal-cord`, `safety-dose`, `medical-ai`.
- New role, committee or media appearance: add an entry to the matching array in `data/cv.json`.
- A media item with `"youtube": "<video id>"` becomes the featured, playable video.
- Change `meta.lastUpdated` after edits.

## Generating other CV formats
Because the content lives in JSON, other versions (short CV, English-only, PDF, Word) can be generated from `data/*.json` without retyping.

## Local preview
`python3 -m http.server` in this folder, then open http://localhost:8000
