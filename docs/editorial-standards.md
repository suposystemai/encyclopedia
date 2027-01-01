---
description: "Editorial standards for the SupoSystem Encyclopedia: how entries are scoped, classified, reviewed, licensed and corrected."
---
# Editorial standards

## Scope and classification
Each record uses one stable SSE identifier and one principal division: Frameworks and philosophy; Scientific research; Laws and terminology; Literary universes; Characters; Artificial agents; Institutional governance; Software and infrastructure; Music and visual works; Institutional chronology.

Entry types: institutional_record, research_finding, research_hypothesis, philosophical_framework, fictional_canon, proposed_law, ratified_law, technical_specification, historical_record. The evidence tiers Established, Supported, Analogical and Speculative apply at claim level; use not_applicable for fiction itself. A law needs scope and dated ratification evidence before the ratified label. A result needs its method, assumptions and limits. A fictional event is not historical evidence. A primary institutional record verifies that the institution published a statement, not that every claim within it is true.

## Required fields
Identifier, title, division, type, revision, source URLs and locators, access date, source attribution, contributor, evidence boundary, disclosure clearance, review decision, distinct reviewer, review date and public acceptance date. Use `SSE-000001` format. Never reuse IDs. Redirect or mark a superseded entry; preserve correction history.

## Review and disclosure
Archivist extracts only authorized public material. A separate reviewer checks source passages against every material claim, edition, dates, attribution, classification, boundaries and privacy. A distinct editor accepts release; automated structure checks do not replace substantive review. Record conflicts of interest; internal cross-model review is not outside institutional endorsement. Private drafts, sealed data, credentials and sensitive personal details stay out of the public repository and its history. Publish only cleared paraphrases and properly licensed material; preserve exact source-specific credits and licenses. On privacy removal, ordinary revision history may retain material: stop publication and coordinate history remediation instead of merely deleting a page.

## Working Archive licensing

On December 25, 2026, Michael S. Moniz approved a standing license for [Working Archive](working-archive.md) documents. Unless otherwise marked, original text that he controls and approves for publication in the archive carries [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/) (CC BY-NC-SA 4.0).

For each release, editors follow three steps.

1. Confirm which version or passages Michael approved for publication. For an excerpt, the license covers only the published passages. The rest of the manuscript remains outside that approval.
2. Preserve existing licenses and credits. Identify third-party material and its terms separately. Resolve uncertain rights before publication.
3. Apply the standing license to eligible text that lacks a license, without seeking a second licensing decision. Include the notice and attribution in the reading copy and any accompanying plain-text edition.

The usual review and disclosure requirements apply to every release. [Approval record](release-history.md#december-25-2026-working-archive-licensing)

## Correction and metrics
Corrections retain the record ID and increment revision. Record date, reviewer, rationale and links to superseded public claims; privacy exceptions require separate handling. Track candidate, accepted and deployed entries separately. The Growth and Value Ledger tracks output, cost and mapped intellectual assets. The Ember Ledger remains a separate external recognition operation; no internal entry counts as an ember.

## Approved schema extension

Four additional entry types: `agent_profile` (affiliation, operator_status, as_of); `methodology` (claim_evidence_tiers); `concept_note` (source_version, source_date, novelty_boundary, must_not_claim); `creative_work` (content_advisory, collaboration_credit, fiction_boundary). A research hypothesis need not already report results; it is a testable explanatory proposal. A concept note may instead advance a conditional argument or define a problem without claiming results. Report results separately from hypotheses. Catalogue facts about fiction are distinct from fictional events. Preserve original historical terminology and record conflicts explicitly. Agent voice or role separation does not establish operator independence.

### Enforcement revision v0.4
The four additional types are inactive unless a separately committed `schema-approval.yml` records schema `sse-types-v0.4`, decision `approved`, approving editor, date and actual approval record. The founding editor approved this extension on 2 December 2026; the approval is recorded in the repository and the founding release history. All accepted records require stable `contributor_id`, `reviewer_id`, and `accepted_by_id` values assigned consistently to distinct actors, plus `reviewed_revision` equal to `revision`. These fields are not identity authentication. Review and release authority must be enforced by repository governance and human checks. Use quoted ISO dates (YYYY-MM-DD); source dates cannot postdate access. Claim tiers must be exact enumerated values; a list of differing tiers requires a separate `source_inconsistency_note`. The validator checks structure, not truth, rights clearance, or identity. The founding editor authorized installation on 2 December 2026.

See [founding release and review history](release-history.md).
