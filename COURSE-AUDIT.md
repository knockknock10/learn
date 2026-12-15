# CLF-C02 quality review — 2026-12-14

The course maps all 19 official task statements and 111 named service entries. AWS's published scope is non-exhaustive. This mapping is not an assurance of passing or of complete mastery.

Findings and corrections:
- Initial foundations were uneven; expanded five short lessons with numerical examples, failure boundaries and causal reasoning.
- Added concrete root-required examples, member-account exceptions, and the legacy support-plan transition including Enterprise On-Ramp and GovCloud.
- Original bank: 281 questions (170 topic, 46 checkpoint, 65 mock). Added an independent 24-question transfer challenge with plausible alternatives and explanations. It is not a second full-length mock.
- Five-question quizzes are knowledge checks. Current passing uses the latest score. First-attempt scores are kept where recoverable, not reconstructed from a best score.
- Simulations are not hands-on deployments. CLF-C02 does not assess implementation, troubleshooting, architecture design or performance testing.
- No existing quiz order or answer keys are changed.

Readiness: explain concepts unaided, solve unfamiliar scenarios, complete the timed mock, remediate weaknesses after a delay, and use the independent AWS official question set and official practice exam if eligible. The 90% target is a conservative local study benchmark, not an official pass prediction.

Primary sources:
- https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html
- https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-in-scope-services.html
- https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-revisions.html
- https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html
- https://docs.aws.amazon.com/awssupport/latest/user/support-plans-eos.html
- https://aws.amazon.com/certification/certification-prep/

Remaining: independent question quality validation, fresh official practice results, full real-browser regression testing, and real engineering implementation work.

## Follow-up — 2026-12-14

The transfer challenge previously recorded missed scenario indexes and review dates but did not expose them in the course Revision center. Added latest-attempt domain counts (6/7/8/3 questions respectively), missed scenario explanations and links to matching lessons, a review date, and a retake link. The small original bank is not an official score estimate; no answer order, storage key or scoring threshold changed. Missing or inconsistent historical records are not reconstructed. Reviewed the official CLF-C02 guide again: https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html

Validation: checked the actual 24-question bank and answer indexes, ran isolated helper and rendering assertions for absent, perfect, mixed, all-missed and invalid records, and added reproducible Node regression tests (`node --test tests/challenge-review.test.cjs`). Full browser regression and deployed verification of this patch remain pending. Next: verify the browser experience with real local progress before expanding the bank.

Integration follow-up (2026-12-14): main advanced with the queue reliability lab. Integrated the additive review patch without replacing the existing practice or overview wrappers, retaining the lab and the original question bank. Executed 19 isolated assertions against the combined source using the actual bank, including invalid saved records and lab link preservation by source inspection. Native Node runner and full browser checks remain pending; the public Pages URL was not reachable from the research environment. Keep this change in a separate review branch until verified.


## Private CLF-C02 edition

- Verified the four domains, their 24%, 30%, 34%, and 12% weights, the 19 task IDs, the 111 named service entries and the 65-question, 90-minute exam format against the official guide and exam page. Guide revision 1.3 was the latest listed on December 14, 2026.
- The second full mock adds 65 newly written questions, applies the same domain counts as Form A (16, 19, 22, 8), and contains 10 multiple-response questions. Both forms report raw scores. They have separate draft and result keys.
- Nine paired comparisons teach how one requirement changes the service selection. The coverage map distinguishes direct task lessons from the three cross-domain exam-prep lessons.
- Verified diagram loading, walkthrough navigation, an interactive model calculation, knowledge-check validation and feedback, service search, comparison feedback, mock navigation, answer and flag persistence, resume, submission and results reopening in Chrome. Automated checks cover the content structure and expired-attempt scoring.

## Study check and 2027 courses

On December 14, 2026 the study check was compared with the [official revision history](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-revisions.html) and all four domain lists. The site maps 31 lessons directly to task statements and lists three additional exam-skills lessons separately. All 34 lesson, quiz and notebook destinations appear in the study check. A task counts toward practice progress only if every linked lesson has a passing latest quiz. A single topic can inform several tasks. The count is a study aid and does not forecast a scaled score.

A browser pass opened all nine cross-domain practice links, verified note persistence, search and retrieval, and checked 126 course screens at phone width. Every one of the 83 available settings in the 21 additional experiments produced the expected result in the mobile preview. Practice drafts survived a reload and an assisted attempt produced a retry date. A subsequent independent attempt preserved the first result. These checks used local test records independent of the private learner’s browser.

## Guided courses, final problems and weekly practice

The December 14 course expansion retains the original 42 lesson IDs, adds 93 guided units and keeps the 34 CLF-C02 lessons separate. Each of the 21 courses outside Cloud Practitioner has a worked final problem with a second condition, a mixed quiz and three introductory terms. The AWS study check now includes a separate scenario for each of the 19 objectives. A deep link or a refreshed scenario keeps the selected task.

In Chrome at 360 CSS pixels, all 135 lesson screens, 21 practice pages and 21 final problem results fit without page-level horizontal overflow. The Java quiz restored 13 selected answers after a reload. With three correct, it offered ten for retry. The browser also retained a corrected final answer, self-review and explanation, a running practice timer, a weekly draft, and AWS objective notes. Text and Java downloads were exercised separately.

The tests run the five Java output examples and all 32 weekly reference methods, including 68 fixed checks. The numerical fields verify a specific prediction. Written answers, complexity arguments and outcomes need self-review. Code in the browser is never submitted to a judge. The text export is a reading copy of the current selection and cannot restore browser storage.

## Placement edition · 14 December 2026

Reviewed the Microsoft technical interview guidance, Amazon university SDE assessment, CodeSignal General Coding Assessment format and the TCS India 2024–26 hiring notice. Practice questions and suggested pacing are independent. The earlier TCS notice gives no assurance of 2027 eligibility or selection format.

Compared the Branchline card with CommitHub revision b47b720b219518fc51d1ccd9ac54db68bf669208 and merged PRs 266 and 269. Checked permission precedence, regression tests, conditional update behavior, merge decisions, migration scripts and storage limitations. This was a source review. Live cutover, environment state and performance were not inferred. At ConvergenceGuard revision 5a87e8ef3138e918ee5b34406e5e5ea5b4e9b7cb the only three tracked changes are service directory placeholders. A separate event replay models a proposed design. Confirmed merged status of the five existing contribution examples.

All 16 Java reference solutions ran against 32 cases on each of three seeds, plus a boundary input per problem. An independent small-input solver supplies expected values. Tests also check time boundaries, invalidation of old report lines, project-specific checklists, review notes, scoring and application links. In a Chrome preview, 52 new or affected pages fit at 360 CSS pixels. Verified fresh start, resume, submission, retake history, a real Java report and an invalidated report, diagnostic grading, both project models and note retrieval. The first-start timer defect found during this pass is covered by a regression test.
