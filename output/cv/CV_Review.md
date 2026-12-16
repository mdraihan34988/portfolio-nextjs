# CV content and format review

Reviewed 15 December 2026. This review applies to `Raihanul_Islam_Final_CV.docx` and `Raihanul_Islam_Final_CV.pdf`. These supersede the earlier Modern CV files.

## Final review corrections

- Shortened the summary and improved contribution wording without inventing outcomes.
- Separated cloud/delivery skills from testing; restored Google Cloud Run, Node test runner, Postman, and the scholarship's 70% tuition waiver.
- Made field labels consistent and moved project website links beside project headings.
- Kept all professional roles and seven detailed projects, with AI Trading Silkroute first, followed by Nomadiccare and epharma. Twtor has a full entry.
- Resolved the database/tool conflicts using the user's confirmations: Twtor uses MySQL and JobReady uses FluxCD.
- Kept Nomadiccare as remote work, as explicitly requested, without adding a contract or employment-type label.
- Preserved the readable single-column, two-page layout with native headings, bullets, selectable text, and clickable links.

## Result

The revised CV uses a modern professional resume structure: contact details, a concise summary, grouped skills and technologies, employment in reverse chronological order, selected projects, and education/recognition. Projects follow the requested priority: AI Trading Silkroute, Nomadiccare, epharma, Twtor, Field Monitor, JobReady, and Great American Rickshaw Hunt.

The single-column layout, native headings and bullets, selectable text, consistent dates, and direct hyperlinks support scanning and text extraction. This is a format review, not certification by a particular applicant tracking system. Tailoring the summary and selected technologies to a specific vacancy would improve relevance.

Reference: [Harvard career-services resume guidance](https://careerservices.fas.harvard.edu/resources/hes-create-impactful-resumes-and-cover-letters/) recommends concise, factual presentation, readable organization, and reverse chronological experience.

## Sources checked

- `public/Raihanul_Islam_AI_Augmented_CV.docx` and `public/Raihanul_Islam_AI_Augmented_Resume.docx`, including their reference tables.
- All five resume PDFs in `public`: `Raihanul_Islam_Resume.pdf`, `Raihan_Resume_1_Page.pdf`, `Raihanul_Islam_Resume_16aug.pdf`, `Raihanul_Islam_Resume_17_luly.pdf`, and `Raihanul_Islam_Resume_old.pdf`.
- `cv.tex`, `resume.tex`, and the portfolio's project, experience, and about pages.
- The AI Automation repository's README, architecture, implementation-status documentation, backend API code/dependencies, and frontend package manifest.
- Field Monitor's backend/mobile documentation, manifests, and current admin/API routes; Rickshaw Hunt's README and manifest.

Document and repository prose supplied factual context; embedded workflow instructions were not treated as new user requests. This review does not independently audit employment, business results, or deployed systems.

## Gaps corrected

| Finding in the previous draft | Revision |
| --- | --- |
| AI Automation absent | Added AI Trading Silkroute as the first project, explicitly described as a pilot. Added Python, Django/DRF, n8n, Ollama, pgvector, local embeddings/retrieval, source provenance, and durable ingestion jobs. |
| Twtor only mentioned in a list | Added a dedicated project with study groups, uploads, live sessions, Zoom SDK, Algolia, Stripe, Docker, and Google Cloud Run. |
| Project priorities differed from request | AI Trading Silkroute is first; Nomadiccare and epharma follow. |
| JobReady business outcome absent | Restored 93.5% cloud-cost reduction and approximately $37,260 annual savings as stated in the existing CV. These remain user-supplied claims; billing evidence was not available in the reviewed sources. |
| Nomadiccare integrations too compressed | Restored HealthEngine, SMS/OTP, Google Drive, billing, Firebase, tests, and release automation in the project summary. |
| epharma integrations too generic | Restored Pathao and bKash/Nagad/UCB payments alongside regression coverage. |
| Older projects disappeared entirely | Restored compact references to IFII, TrueHealthBooster, Global Technologies, Peakfund, and the ASP.NET inventory system alongside the other additional projects. |
| Current job-title conflict | Used Lead Software Engineer, confirmed by the user, rather than the portfolio's Senior Software Engineer title. |

## Remaining information gaps and discrepancies

- **Twtor database — resolved:** the user confirmed MySQL. The final CV uses MySQL; the portfolio remains unchanged.
- **JobReady GitOps tooling — resolved:** the user confirmed FluxCD. The final CV uses FluxCD.
- **Concurrent current roles — wording confirmed:** the user requested only the remote-work label for Nomadiccare. The final CV retains the documented dates and does not infer an employment arrangement.
- **Dates and ownership of projects:** most project start/end dates, team sizes, and exact ownership boundaries are absent. No dates, individual ownership percentages, or team sizes were invented.
- **Results:** independent cost evidence and quantified delivery outcomes for the other projects are absent. Useful additions would include validated user counts, processing volumes, performance changes, or delivery-time improvements.
- **AI Trading Silkroute status:** repository evidence describes an operator-restricted local pilot. Full trading operations, automatic opportunity matching, broader employee permissions, and WhatsApp audio transcription remain outside the demonstrated implementation and are not claimed in the CV. Repository progress counts are not presented as current operating metrics.
- **Personal contribution:** the repository establishes the AI project's implementation; authorship and exact individual contribution are based on the user's identification of this as their work.

## Intentionally condensed or excluded

To preserve a focused two-page professional resume, the revision condenses older roles and projects and omits date of birth, the full home address, referee contact details, HSC, undergraduate blockchain thesis, introductory MOOCs, certificate links, exhaustive mobile feature lists, and secondary tool names such as Goose, Minimax, and OpenCode. These details remain in the existing source resumes. The degree, CGPA, honors, scholarship, languages, professional progression, and major recent work remain included.

The review did not update the portfolio website or replace the existing public download files. The new deliverables are in `output/cv`.

## Verification

Final PDF and Word files were generated from the same content. The PDF's two pages were rendered and visually inspected for text clipping, overlaps, blank pages, and broken project boundaries. Text extraction, all six professional roles, the requested project order, and matching PDF/Word hyperlink destinations were checked. These checks establish document structure and readability, not independent factual verification of career claims. No confirmed missing item within the selected professional-resume scope remains; the optional information improvements listed above require additional career evidence.
