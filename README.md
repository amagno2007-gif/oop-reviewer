# OOP Final Reviewer — Python Modules 5–10

A focused, offline-friendly study site for the Python OOP final exam.

**Live site:** https://amagno2007-gif.github.io/oop-reviewer/

## What is inside

- Complete notes for Modules 5–10, rewritten for clarity and exam use
- 84-question bank: 6 module quizzes (10 core items each), Mixed Practice, and Quick 10
- 3 timed mock exams: Mock A (40 items / 45 min), Mock B (30 / 35 min), Rapid Fire (20 / 15 min)
- 48 flashcards with active-recall tracking
- 24 code-output drills with explanations
- A cram sheet for the last 20 minutes
- Progress dashboard with a readiness score, checklist, history, and JSON export

Every practice answer includes an explanation. Mock exams hide feedback until you submit, so they feel like the real thing.

## How to study

1. Read the notes for a module.
2. Take that module quiz. Aim for 8/10 before moving on.
3. Review every missed answer, then retry the missed questions.
4. Use the flashcards and code drills between quizzes.
5. Finish with Mock Exam A. Review the misses, then read the cram sheet.

The readiness score blends notes reviewed (25%), module quiz average (30%), flashcards mastered (20%), and best mock score (25%). **75% is the study target**, not a guaranteed exam grade.

## Share it

Two options:

- **Send the link:** https://amagno2007-gif.github.io/oop-reviewer/
- **Send one file:** `OOP-Final-Reviewer.html`. It has all HTML, CSS, JavaScript, and content inlined. It opens in any modern browser and works completely offline. No installation, account, or internet connection needed.

See [HOW-TO-SHARE.txt](HOW-TO-SHARE.txt) for short instructions you can copy.

## Privacy

Everything runs in the browser. There are no analytics, no network requests, and no accounts. Progress is saved in the browser's `localStorage` and can be exported as JSON from the progress page.

## Run locally

Open `index.html` directly, or serve the folder:

```powershell
python -m http.server 8000
```

Then open http://127.0.0.1:8000/.

To rebuild the single-file version after editing the source:

```powershell
python build_offline.py
```

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Main page and study notes |
| `styles.css` | Light/dark theme and layout |
| `data.js` | Questions, flashcards, drills, and mode definitions |
| `app.js` | Quiz engine, flashcards, drills, progress, routing |
| `OOP-Final-Reviewer.html` | Standalone offline build |
| `build_offline.py` | Inlines the source files into the standalone build |

## Note

This is an unofficial study aid based on the supplied Modules 5–10 reviewer. It is not affiliated with the course instructor or school. If your instructor's slides differ on a detail, follow the slides.
