<p align="center"><img src="assets/logo.svg" width="120" alt="SajedVault logo"></p>

# SajedVault

Personal college workspace for syllabus tracking, notes, code labs, blackboard, and PUKU AI search.

SajedVault is my personal college workspace, built by
[Sajed Rahman](https://github.com/sajedrahmanorpo), a CSE student and developer
from Rangpur, Bangladesh. I organize my syllabi by unit and exam priority, keep
Markdown lecture notes and lab experiments together, sketch on a blackboard,
and use **PUKU AI** to search my own vault and prepare for viva. Exam dates
link straight to the official National University notices instead of copied
dates that go stale.

Live: https://sajed-vault-sajed8.vercel.app

Portfolio: https://sajed-9qz.pages.dev

## Features

- **Dashboard** — subject progress, pinned exam items, continue-studying list
- **Vault** — syllabus / note / code / lab items with Markdown notes, copyable
  code blocks, tags, pinning and not-started → in-progress → mastered status
- **Subjects** — upload a whole semester at once (paste, CSV or JSON), edit or
  re-upload to update by course code, divided into 8 or 12 semester sections, each with its own upload/add and progress
- **Lab & Viva** — aim, apparatus, algorithm, sample output and viva practice
- **Blackboard** — draw, save snapshots and keep board notes
- **Exam Notices** — official NU notice links, my CSE নোটিশ extension link and
  an exam checklist saved on the device
- **Profiles** — local profiles that stamp who added what
- **PUKU AI** — my vault assistant for search and viva prep over my own notes,
  with optional bring-your-own Gemini API key for AI answers grounded in the vault
- **Bangla / English** interface toggle and light / dark theme
- **Ctrl+K** command search across items and subjects
- **Export / import** the whole workspace as one JSON file for backup

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

Data is stored in the browser (`localStorage`). The starter pack is sample
content — edit it into a real semester or delete it. Export regularly to back
up the vault.

## Roadmap

- Cloud sync so my vault follows me across devices
- File attachments (PDF notes, lab report scans)
- Live NU CSE notice feed inside the app

## License

MIT
