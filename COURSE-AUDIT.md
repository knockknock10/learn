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
