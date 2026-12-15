# learn.

A lightweight personal engineering course library.

## Navigation

Library → subject → course → learning space. The AWS Cloud Practitioner course includes the four exam domains. The Placements section connects the DSA, backend, system design and DevOps tracks. The 2027 guide lists all 22 courses and suggested paths through them. The architecture workshop is for design practice.

- `index.html`: accessible application shell
- `styles.css`: responsive card-based design and themes
- `catalog.js`: subject, course and module metadata
- `app.js`: hash navigation, search, bookmarks and notes

## Run

Build with `node scripts/build-static.mjs`. To use the app locally, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist`. GitHub Pages serves the root of the main branch at [learn.](https://knockknock10.github.io/learn/). Hash routing supports direct course links without server rewrites. Notes, bookmarks and theme preferences are stored on the current browser. No backend or external assets required.

Official CLF-C02 exam guide: https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html

## Visual assets and interactions

Original local SVG illustrations and brand mark in `assets/`; technology marks from Devicon with its MIT license and trademark notice in `assets/logos/`. The quick course switcher opens with Ctrl/Cmd+K, recent courses are saved locally, and all links support normal browser navigation. No external image services or font requests.

## AWS CLF-C02 curriculum

`content/clf-c02.js` contains the roadmap and Week 1; `content/clf-c02-week2.js` through `content/clf-c02-week6.js` contain the remaining lessons, official source links, original questions and recall cards. `learning.js` renders weekly navigation, lessons, quiz scoring, mastery, local progress, revision scheduling and a demand simulation. A latest score of at least 80% marks a topic as currently passing; week completion also requires the checkpoint. Progress is browser-local, not a prediction of the official scaled score. All six weeks are now published.

Early successful retakes do not advance the review interval. The revision center includes recent attempt history, missed questions, and weekly checkpoint review. The latest 30 attempts per assessment are retained in the browser.

## Reading, reference and quizzes

The Learn tab is a dedicated reader with topic navigation, interactive walkthroughs, comparison tables, glossary, references and independent read status. The Revision tab includes compact per-topic reference pages. Quizzes are separate routes and preserve the existing question order and progress keys. The first lesson has been expanded from fundamentals; Week 1's six topics have structured reference material. All 34 lessons include reference material and guided walkthroughs. Original study material, not an official AWS course.

## Full curriculum and timed exam

34 lessons, 170 topic questions, 46 weekly checkpoint questions, a 24-question reasoning challenge, and two separate 65-question timed mock forms (370 scored practice questions). The course maps every lesson to the CLF-C02 guide, with cross-domain mappings for the three exam-prep lessons. Scope reviewed 2026-12-14. Each 90-minute form supports flags, locally saved drafts, a deadline that persists through refresh, and domain-level review after submission. All practice questions count toward raw scores. The 90% study target is a personal benchmark. No AWS account is required for the course exercises.

The Compare tab includes nine paired service decisions with explanations and browser-local completion. Practice topics include identity, storage, messaging, and billing. The Mock exams tab shows the saved status of both forms independently.

## Visual learning and coverage audit

34 locally hosted original SVG concept maps, eight additional interactive browser-only models (plus the original capacity simulation), and 34 open-ended teach-back prompts in Revision. All quantitative model rates are illustrative, not real pricing. The roadmap includes a searchable mapping of 111 named entries from the current English official in-scope service list reviewed 2026-12-14, alongside the 19 task statements. The published AWS list is not exhaustive. No paid AWS resources are required. Diagrams are simplified teaching models, not deployment blueprints.

Coverage review also checks the current guide revision 1.3 (October 29, 2026), includes clarifications for multi-Region designs, IAM password policy, AWS Auto Scaling, partner benefits and legacy names. The indexed service names use common abbreviations. AWS does not publish a comprehensive exam-question list.

## Independent quality review

See [COURSE-AUDIT.md](COURSE-AUDIT.md) for the curriculum and question audit. Existing assessments retain their IDs and question order. Current topic checks use the latest score.

Build the deployable directory with `node scripts/build-static.mjs`. Run the course and assessment checks with `node --test tests/*.test.cjs`.

## Engineering practice

[Queue reliability lab](labs/queue-reliability.html) connects the messaging lesson to a zero-cost Java 17+ coding task. The supplied `QueueLab.java` intentionally leaves `Ledger.apply` unfinished; its five tests cover first delivery, duplicate delivery, out-of-order distinct IDs, conflicting payload and concurrent retries. The browser demonstration is a simplified model, not an AWS emulator. Neither local in-memory storage nor a passing test suite proves distributed exactly-once processing.

## Semester preparation

Open `#placements` for the 16-week plan and local AWS progress summary. The DSA, backend, system design and DevOps entries also link to the relevant practice.

- 22 guided Java problems and four additional problems in two timed assessments. Files include a main method and checks. Run with JDK 17 or later. The browser never executes Java.
- 10 SQLite exercises with three datasets each. The worker loads sql.js 1.13.0 locally under its MIT license. Serve over HTTP or HTTPS so browsers allow worker execution.
- 17 core concepts with knowledge checks, five contribution interviews, two 45-minute mock prompts and two eight-question campus practice sets.
- A local queue simulation and benchmark worksheet. No connection to production resources.
- Course notes, practice answers, deadlines, review intervals and application records stay in local storage in the current profile. Review exports Markdown and Applications exports JSON. Moving between origins or clearing browser data does not preserve these records.
- Test with `node --test tests/*.test.cjs`. The Java integration check runs when a JDK is installed.

## Guided study and validation

Each Java activity includes an explanation, a trace for each curated example, a Java method editor, a counterexample and a follow-up. The interactive models visualize the reference logic and never execute learner input. The 102 models are checked against the expected outputs. Independent small-input algorithms exercise the 22 reference programs and four assessment programs on 832 deterministic generated cases in addition to the 120 supplied checks.

The SQL lab uses three datasets including one that separates id order from duration order. Earlier completions remain in the study record and are labelled as earlier passes until a fresh three-set pass. Engineering contains two checks per lesson, a practical answer field and a worked comparison. The archive contains the attempts recorded on this browser from the first retake after this change. Application stage history starts with the last known stage for legacy entries. Legacy dates are unknown.

The queue lab stores summaries only. Preserve original measured input separately. Browser data is profile-specific. Each learner must independently validate any project claim before including it in a résumé.

## 2027 study guide

Open `#placements/guide` for the suggested study order, independent exercises, campus and direct application guidance, and a personal evidence checklist. Use `#aws/cloud-practitioner/resources` for the CLF-C02 study check. The website never uploads a study record to an employer or external judge.

- The other 21 courses contain 210 guided lessons, with 9 to 17 per course. Each course includes a glossary, a model to experiment with, a mixed quiz that reuses lesson questions and a separate final problem. Finals check a number, then provide an explanation, a change in assumptions and two self-review prompts. Solutions Architect is a design workshop. Only Cloud Practitioner is mapped to the full certification blueprint.
- `content/studios.js` holds the course objectives and original IDs. `content/learning-paths.js` supplies the teaching order and additional lessons. `content/course-projects.js` contains terms and final problems. Each lesson contains its title, scenario, explanation, example, question, choices, correct index, takeaway, task and worked comparison in that order. `content/reading.js` holds the reference titles and URLs.
- `experiments.js` is a collection of 21 small deterministic models. The 83 input settings have independent expected outcomes in `tests/study-guide.test.cjs`. The models do not provision or query infrastructure.
- The 16 independent practice pairs include 32 built-in problems, 68 examples, worked explanations, complexity analysis and downloadable Java tests. Links to CSES are optional extensions. Use a JDK 17 or newer for execution. The browser checks predictions only. Timers, practice outcomes, drafts, two-day retries, reflection notes and earlier attempts stay in this browser. The learner reports their outcome and the site makes no claim about a judge verdict.
- The searchable study book at `#notes` combines course takeaways, personal notes, final problem attempts, interview material and weekly practice. Download all or just the matching entries in a text file. This is a reading copy. Progress and timers stay in the browser profile.
- The AWS study check includes 19 new scenarios with notes, one per task. The score is independent of the 370 questions in the lesson, checkpoint, challenge and timed exam banks.
- The Java output lab has five complete runnable programs. Predict the output first and compare against the reference before downloading the source.

Test the full site with `node --test tests/*.test.cjs` and build with `node scripts/build-static.mjs`. The hosted build opens the course library on a first visit. Direct links work through the hash router.

## Project interviews and screening practice

The placement guide links to `#placements/screens`, `#placements/portfolio/branchline` and `#placements/portfolio/convergence`. The project picker changes the 16 weekly project assignments and uses independent checkboxes for each track. Existing Aevor completion records retain their keys. The project cards include source snapshots, self-rated rehearsals, follow-ups, notes, diagrams and deterministic simulations. Convergence Guard is a design exercise.

- Three 70-minute mixed screens and two 90-minute extended screens add 16 original Java problems. Run downloaded files with a local JDK 17 or newer. The Java integration tests also require a JDK.
- Each download contains 32 visible cases. Paste the final LEARN line into the same draft. The fingerprint catches accidentally mismatched copies. This is personal practice with learner-supplied reports. It does not provide a trusted judge, proctoring or a percentile.
- `#placements/interviews/baseline` has 24 diagnostic questions. The debugging and ownership interviews use self-review. `#placements/guide` uses saved outcomes to suggest what to work on. Employer instructions and the campus notice determine actual eligibility and assessment details.
- The public site serves static files. All learner-entered records remain local to the browser profile. External source links open only when chosen.

## Course library and independent practice

The library opens by default. The original Cloud Practitioner link still works. Search by topic or filter by subject. Each of the 21 other courses has a set of applied lessons, a three-step worked example per applied lesson, and independent numeric problems. The original 135 lesson IDs and notes remain unchanged. Applied lessons start at ID 101 in each course.

Open `#workout` to practise across courses, or append `/problems` to a guided course URL. Timed practice allows 90 seconds per problem across the set. Untimed mode is the default. The site grades whole-number predictions locally. Use the written walkthroughs to evaluate your reasoning.
