# learn.

A lightweight personal engineering course library.

## Navigation

Library → subject → course → learning space. The AWS Cloud Practitioner course includes the four exam domains. Other courses are metadata only; lessons, quizzes and revision content will be added separately.

- `index.html`: accessible application shell
- `styles.css`: responsive card-based design and themes
- `catalog.js`: subject, course and module metadata
- `app.js`: hash navigation, search, bookmarks and notes

## Run

Open `index.html` or run `python3 -m http.server 8000`. GitHub Pages serves the root of the main branch. Hash routing supports direct course links without server rewrites. Notes, bookmarks and theme preferences are stored on the current browser. No backend or external assets required.

Official CLF-C02 exam guide: https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html

## Visual assets and interactions

Original local SVG illustrations and brand mark in `assets/`; technology marks from Devicon with its MIT license and trademark notice in `assets/logos/`. The quick course switcher opens with Ctrl/Cmd+K, recent courses are saved locally, and all links support normal browser navigation. No external image services or font requests.

## AWS CLF-C02 curriculum

`content/clf-c02.js` contains the roadmap and Week 1; `content/clf-c02-week2.js` through `content/clf-c02-week6.js` contain the remaining lessons, official source links, original questions and recall cards. `learning.js` renders weekly navigation, lessons, quiz scoring, mastery, local progress, revision scheduling and a demand simulation. A latest score of 80% marks a published topic as currently passing; week completion also requires the checkpoint. Progress is browser-local, not a prediction of the official scaled score. All six weeks are now published.

Early successful retakes do not advance the review interval. The revision center includes recent attempt history, missed questions, and weekly checkpoint review. The latest 30 attempts per assessment are retained in the browser.

## Reading, reference and quizzes

The Learn tab is a dedicated reader with topic navigation, interactive walkthroughs, comparison tables, glossary, references and independent read status. The Revision tab includes compact per-topic reference pages. Quizzes are separate routes and preserve the existing question order and progress keys. The first lesson has been expanded from fundamentals; Week 1's six topics have structured reference material. All 34 lessons include reference material and guided walkthroughs. Original study material, not an official AWS course.

## Full curriculum and timed exam

34 lessons, 170 topic questions, 46 weekly checkpoint questions, and a separate 65-question timed mock (281 questions total). All 19 official CLF-C02 task statements are mapped to lessons on the course roadmap. Scope reviewed 2026-12-14. The 90-minute mock supports question navigation, flags, locally saved unfinished attempts, automatic submission on timeout while open, and per-domain review after submission. All 65 practice questions are scored; these raw percentages are not AWS scaled scores. The 90% study target is a personal benchmark, not an official pass mark. No account or paid AWS resources are required to read or take quizzes.

## Visual learning and coverage audit

34 locally hosted original SVG concept maps, eight additional interactive browser-only models (plus the original capacity simulation), and 34 open-ended teach-back prompts in Revision. All quantitative model rates are illustrative, not real pricing. The roadmap includes a searchable mapping of 111 named entries from the current English official in-scope service list reviewed 2026-12-14, alongside the 19 task statements. The published AWS list is not exhaustive. No paid AWS resources are required. Diagrams are simplified teaching models, not deployment blueprints.

Coverage review also checks the current guide revision 1.3 (October 29, 2026), includes clarifications for multi-Region designs, IAM password policy, AWS Auto Scaling, partner benefits and legacy names. The indexed service names use common abbreviations. AWS does not publish a comprehensive exam-question list.

## Independent quality review

See [COURSE-AUDIT.md](COURSE-AUDIT.md). The new 24-question reasoning challenge brings the original practice bank to 305 questions. Existing assessment order and keys remain unchanged. First-attempt scores are retained when known; current topic checks use the latest score, not the best. Local practice is not an official exam score.

## Engineering practice

[Queue reliability lab](labs/queue-reliability.html) connects the messaging lesson to a zero-cost Java 17+ coding task. The supplied `QueueLab.java` intentionally leaves `Ledger.apply` unfinished; its five tests cover first delivery, duplicate delivery, out-of-order distinct IDs, conflicting payload and concurrent retries. The browser demonstration is a simplified model, not an AWS emulator. Neither local in-memory storage nor a passing test suite proves distributed exactly-once processing.
