# CISSP Study Hub

[Open the study hub](https://mkheira1923.github.io/CISSP-Study-Hub/) · [Start studying](https://mkheira1923.github.io/CISSP-Study-Hub/#learn) · [Exam guide](https://mkheira1923.github.io/CISSP-Study-Hub/#outline) · [Resource library](https://mkheira1923.github.io/CISSP-Study-Hub/#library)

Independent, self-paced practice for the CISSP exam. Content reviewed December 25, 2026. This is an independent learning aid with original questions. It is not affiliated with ISC2 and cannot predict a pass.

## Start a study session

1. Set the date using the outline selector. Without a date, automatic mode follows the local calendar.
2. Start with the first lesson or take the eight-question diagnostic. Each domain contributes one scenario. The 10-question mixed quiz also includes all eight domains.
3. Read the lesson behind a missed answer. Work through its example, study four cards and explain the decision in your own words.
4. Take a lesson quiz, a 10-question domain quiz or a timed 20-question domain exam. Use the review plan to find the relevant chapter and retry missed questions.
5. Choose **Practice > Compare close answers** for two decisions per domain. Make a choice and explain why the closest alternative falls short. Flag guesses and revisit them in the results.
6. Use a timed mock to practice pacing. Check how many items are unattempted before starting. Afterward you can practice unanswered or flagged questions separately, repeat the timed set, or try new scenarios on missed topics when available.

## Coverage

| Domain | Lessons | Through April 14, 2027 | From April 15, 2027 | Current / updated prompts |
| --- | ---: | ---: | ---: | ---: |
| 1. Security and Risk Management | 12 | 16% | 13.6% | 75 / 76 |
| 2. Asset Security | 6 | 10% | 12% | 41 / 42 |
| 3. Security Architecture and Engineering | 10 | 13% | 12.8% | 60 / 61 |
| 4. Communication and Network Security | 7 | 13% | 12.8% | 48 / 49 |
| 5. Identity and Access Management | 6 | 13% | 13.6% | 41 / 42 |
| 6. Security Assessment and Testing | 6 | 12% | 11.2% | 41 / 42 |
| 7. Security Operations | 15 | 13% | 12.8% | 82 / 83 |
| 8. Software Development Security | 6 | 10% | 11.2% | 40 / 41 |

The 68 short lessons cover the 62 top-level objective numbers. Letter suffixes split longer objectives into shorter lessons. The 2027 edition renames domain 1 to Security Governance and Risk Management. Both outlines share a common foundation. The 2027 selection changes titles, study emphasis and mock weights, and adds eight transition cases. A separate transition drill is available at any time.

- 272 flashcards double as multiple-choice recall checks. They are counted once in the question totals.
- 156 core scenarios and eight transition scenarios bring the total to 436 distinct prompts (428 on the current outline). Every card includes an explanation shared by lesson, review and quiz. The 16 comparison scenarios and all recall checks explain each alternative. The rest of the scenarios have a rationale for the best answer.
- Form A and Form B have 100 items each, with no overlap between them within an outline. These forms share their bank with other practice modes. Mixed 125- and 150-item forms use the same three-hour limit. A short 25-question sprint runs for 30 minutes. Mixed timed forms, sprints and domain exams prioritize unattempted items, then the least recently answered items per domain. Fixed A and B membership does not depend on past practice.
- Domain allocations use the published percentages rounded by largest remainder. Questions and answer order are shuffled. Timed answers lock on submission and blanks receive zero. Only submitted answers affect the topic history. Earlier blanks are removed from progress where retained history supports an exact correction. The real [ISC2 CAT](https://www.isc2.org/certifications/computerized-adaptive-testing) varies in length and difficulty. These fixed practice forms use single-best-answer items and report raw accuracy only.
- The dashboard counts completed lessons, recalled cards and attempted items separately. The review plan uses the most recent completed attempt per item. Session history keeps the last 50 results. Flag an item for that session or bookmark it across sessions.

## Sources and currency

Check the [official exam outline](https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline) and [ISC2 transition announcement](https://www.isc2.org/insights/2026/11/cissp-exam-outline-update) before booking. The automatic switch covers the two published outlines. Future changes and new book editions need a content review. A reminder to check ISC2 appears after March 25, 2027.

Readings point to the [Wiley Official Study Guide, 10th edition](https://www.wiley.com/en-us/shop/general-introductory-computer-science/isc2-cissp-certified-information-systems-security-professional-official-study-guide-10th-edition-p-9781394254699) by chapter and to public standards, technical documentation and study references. Wiley lists the [11th edition](https://www.wiley.com/en-gb/cissp-certified-information-systems-security-professional-study-guide-11th-edition-p-9781394462339) for April 2027. Chapter mapping remains specific to the 10th edition. The [131-source library](https://mkheira1923.github.io/CISSP-Study-Hub/#library) distinguishes exam authorities, independent technical sources, external tests and candidate reports. The book and commercial exam banks remain with their publishers. Community accounts inform study technique only.

## Privacy and maintenance

The site is static and requires no build, account, remote scoring service, API key or analytics. Study progress is stored in this browser under `CISSP.StudyHub.v1`. An unfinished flashcard deck resumes with its current card, revealed side and retry queue. Starting a different deck replaces this position but preserves card ratings. Use **Settings > Export progress** before changing device or clearing storage. Import replaces this browser's saved state. A timed exam continues against its original deadline. Keep sensitive information out of notes and backup files. GitHub Pages projects on the same hostname share a browser origin.

Serve the folder locally with `python3 -m http.server 8000` or open `index.html`. Run `node check.cjs` for local checks on objective coverage, answer indexing, source references, date switching, shuffled forms, score calculations, legacy timed results, mixed quiz coverage, unattempted question selection, spaced review and retries. These automated checks verify data and behavior. Editorial review is still necessary for factual accuracy.

- `course.js` contains lesson content, chapter references, source IDs, cards and scenario rationales. Preserve lesson IDs and existing card and case order so saved history stays aligned.
- `references.js` contains the annotated resource library. Each entry stores title, link, group and a reading suggestion.
- `engine.js` handles outline weights, bank construction, mock selection and scoring.
- `app.js` renders the interface, local progress, search, reminders and study sessions.
- `style.css` and `mark.svg` provide the responsive layout, dark mode and original artwork.

Refresh the version query on changed assets in `index.html` to prevent mixing cached scripts between releases. Publish with GitHub Pages from the root of `main`.
