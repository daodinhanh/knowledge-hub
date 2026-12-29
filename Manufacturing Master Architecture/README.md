# Manufacturing Master Architecture

A reference architecture for digital manufacturing, documented with the [arc42](https://arc42.org) template. It covers business capabilities, data, applications and technology, with SAP S/4HANA as the system of record and control centre. The result is one interactive web page.

## What it covers

| Section | Content |
|---|---|
| 1–2 Goals, constraints | Goals, stakeholders and constraints |
| 3 Context and scope | Business capabilities and digital maturity, data domains, application context, OT landscape |
| 4–5 Strategy, building blocks | Solution strategy, level-1 overview, level-2 views |
| 6 Runtime | Key scenarios: orders, quality holds, machine data, change data capture, edge offline and replay |
| 7 Deployment | AWS, and Azure with Microsoft Fabric; NATS, OpenTelemetry and Temporal in detail |
| 8 Cross-cutting concepts | Governance, ISA-95 data models, data quality, security, CI/CD, monitoring and roll-back |
| 9–12 Decisions to glossary | Architecture decisions, quality requirements, risks, glossary |
| Sources | Numbered references cited in the text |

Items tagged **Inferred** are the author's judgement rather than taken from a cited source.

## Run it

Open `index.html` in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then go to <http://127.0.0.1:8000>.

The page needs an internet connection for its Mermaid diagrams (loaded from jsDelivr) and its fonts (Google Fonts). Offline, the text, tables, hand-drawn figures and icons still work, but Mermaid diagrams show as source text.

**Using the page**
- Click a building block in section 5 to jump to where it runs in section 7.1. The matching parts of the AWS and Azure drawings light up.
- Use **Expand** on any diagram to zoom.
- Light and dark mode follow your system setting. Reload after switching so the Mermaid diagrams redraw.

## Files

| File | Purpose |
|---|---|
| `index.html` | The finished page. Generated, so do not edit it by hand |
| `build.py` | Assembles `src/` into `index.html`. Python 3.8+, no packages to install |
| `src/sections/*.html` | One file per arc42 section, joined in filename order |
| `src/styles.css` | All styles and the light and dark colours |
| `src/shell-top.html` | Title, fonts, page header and the contents list |
| `src/shell-bottom.html` | Expand viewer, tooltips and the click-through script |
| `src/icons.html` | AWS, Azure and Microsoft Fabric icons as reusable SVG symbols |
| `src/mermaid-loader.html` | Loads and starts Mermaid |

## Edit

1. Change the files in `src/`.
2. Run `python3 build.py`. It also reports links to missing anchors, duplicate ids and duplicate figure numbers.
3. Commit `src/` and `index.html` together. `python3 build.py --check` fails if they are out of step.

Things the build does not do for you:
- **Headings:** section numbers are written in the headings, and the contents list is in `src/shell-top.html`. Update both when you add, move or rename a heading.
- **Figures:** figure numbers are written in the captions and in the text that refers to them.
- **Click targets:** a block links to a row in section 7.1 through `data-dep="dep-…"`. In Mermaid diagrams, the `data-depmap` attribute on the `<figure>` maps node ids to rows.

## Notes

- This is a generic reference, not a description of a specific company's systems. Check sizing, ports and product choices against current vendor documentation before using them.
- AWS, Azure and Microsoft Fabric icons belong to their owners and are used under their architecture-icon terms. Product names are trademarks of their owners. This work is not affiliated with or endorsed by them, or by arc42, ISA or SAP.
