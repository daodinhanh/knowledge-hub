# ISA-95 Training App

A self-paced, interactive course on ISA-95 (IEC 62264), written for manufacturing enterprise solution architects. It is a static web page in plain HTML, CSS and JavaScript, with no build step and no dependencies to install.

## What it covers

**Section 1: Core concepts (9 modules)**
- The parts of the standard and how they build on each other
- Functional hierarchy (Levels 0–4), equipment hierarchy and the functional enterprise-control model
- Categories of information and the object model map
- MOM activity models across production, maintenance, quality and inventory
- An architect's playbook

**Section 2: Data models in practice (20 modules)**
- Resource models: personnel, equipment, physical asset, material
- Process segments, and operations definition, capability, schedule and performance
- Supporting models and the Part 4 work models
- Integration: an end-to-end order flow, Part 5 transactions and B2MML, OPC UA, Unified Namespace
- A scored capstone
- A data platform case study: bronze, silver (ISA-95 tables) and gold layers, with worked OEE, MTTR and MTBF examples

Modules combine clickable diagrams, exercises, an "Architect's lens" on design decisions, and a quiz. Scoring 60% or more completes a module.

## Run it

Open `index.html` in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then go to <http://127.0.0.1:8000>.

The IBM Plex fonts load from Google Fonts. Offline, the page falls back to system fonts.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page shell and all styles |
| `app.js` | Navigation, rendering, diagrams, exercises, quizzes, progress, model map |
| `content-s1.js` | Section 1 modules |
| `content-s2.js` | Section 2: resource, process and operations models |
| `content-s2b.js` | Section 2: supporting models, work models, integration, capstone |
| `content-s3.js` | Section 2: data platform case study |

## Edit or add a module

Each content file adds module objects to `window.S1` or `window.S2`. A module has an `id` (also its URL hash), `sec`, `group`, `part`, `title`, `lead`, `blocks`, `lens` and `quiz`. The sidebar and home page pick up new modules automatically.

Block types are defined in the `R` object in `app.js`: `html`, `cards`, `chain`, `explore`, `pyramid`, `tree`, `table`, `grid`, `uml`, `fem`, `steps`, `code` and `sort`.

If you add a content file, load it in `index.html` before `app.js`. To list a module on the model map, add it to `MAP` in `app.js`.

## Progress data

Progress and quiz scores are stored in the browser's `localStorage` under `isa95-train-v1`. Nothing is sent to a server, and progress does not carry over between browsers or devices.

## Notes on accuracy

- Riverbend Beverages, the running example, is fictional.
- XML, JSON and SQL samples are simplified illustrations, not the normative ISA-95 or B2MML schemas.
- Some of the standard's data flows are omitted, and their names simplified.
- This is an independent learning resource, not affiliated with or endorsed by ISA, IEC or MESA. Refer to the published standard for normative text.
