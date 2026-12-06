# Task 07 — AI Workflow and Agentic Review

## 1. Project Information

- Project: Multilingual Personal Portfolio Website
- Student: Aiganym Marat
- Student ID: 24B031878
- Course: Software Engineering
- Assignment: TSIS #01
- Review date: December 6, 2026

## 2. Review Objective

The objective of this review is to evaluate the quality,
correctness, security, accessibility, maintainability,
and deployment readiness of the multilingual portfolio
website.

AI-generated recommendations are evaluated through
human inspection, manual testing, and available
automated verification results.

## 3. AI Tools

| Tool | Purpose |
|---|---|
| ChatGPT (GPT-6.2) | Planning, requirements, debugging, refactoring and review |
| Bolt.new | Initial implementation, personalization and testing |
| Visual Studio Code | Source code editing and documentation |
| GitHub | Version control and project submission |

Bolt.new was used during the initial implementation
and testing stages.

After the available Bolt AI quota was exhausted,
ChatGPT was used for subsequent debugging,
refactoring and review activities.

## 4. AI Development Workflow

| Exchange | Stage | Main outcome |
|---|---|---|
| 01 | Planning | Requirements, acceptance criteria and Agile iterations |
| 02 | Implementation | Initial multilingual portfolio website |
| 03 | Testing | Automated checks and defect identification |
| 04 | Debugging | Accessibility and storage failure corrections |
| 05 | Refactoring | Reusable mobile menu localization helper |
| 06 | Agentic review | Final quality and release-readiness assessment |

The complete AI prompts and responses are maintained
in the ai directory.

## 5. Context Engineering

The following project context was provided to AI tools:

- Functional and non-functional requirements.
- User stories and acceptance criteria.
- Multilingual requirements for Kazakh, Russian and English.
- Static HTML, CSS and JavaScript architecture.
- Existing source files and translation dictionaries.
- Mandatory data-testid and data-section markers.
- Privacy and security restrictions.
- Accessibility and responsive design requirements.
- Previously identified defects.
- Expected verification procedures.

AI tools were instructed to preserve existing functionality,
avoid unnecessary dependencies, and distinguish actual
test results from assumptions.

## 6. Agentic Review Findings

| ID | Finding | Severity | Classification | Status |
|---|---|---|---|---|
| F-01 | Four accessibility labels were not translated | Medium | Confirmed defect | Resolved |
| F-02 | Mobile menu localization depended on LocalStorage | Medium | Confirmed defect | Resolved |
| F-03 | Duplicated mobile menu label logic | Low | Maintainability issue | Refactoring implemented; build passed |
| F-04 | Malformed translation attribute instructions could cause errors | Low | Potential defect | Defensive validation added |
| F-05 | Previous high school information is missing | Medium | Requirements gap | Open |
| F-06 | Non-module JavaScript bundling warnings | Low | Build limitation | Build passed; artifact verification required |
| F-07 | Public HTTPS deployment has not been verified | Medium | Release verification gap | Pending Task 8 |
| F-08 | Potential insufficient text contrast | Medium | Potential accessibility issue | Further verification required |

## 7. Evaluation of AI Recommendations

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
|---|---|---|---|---|
| R-01 | Localize four accessibility labels | Accepted | Improves accessible multilingual navigation | src/index.html, src/translations.js, T-31 |
| R-02 | Introduce activeLang runtime state | Accepted | Preserves correct menu localization when storage fails | src/app.js, T-15 |
| R-03 | Extract updateMenuLabel() helper | Accepted | Removes duplicated logic and improves maintainability | src/app.js, exchange-05, successful build in 682 ms |
| R-04 | Treat storage failure testing as a complete reliability check | Corrected | The initial write-failure test did not establish read-failure or mobile-menu behavior; additional checks were required | docs/04_testing.md, T-15, T-35 |
| R-05 | Convert classic JavaScript scripts into modules to remove build warnings | Rejected | The existing Vite configuration copies classic scripts separately; architecture migration is unnecessary if the generated artifacts work correctly | vite.config.js, successful production build; final artifact check required |
| R-06 | Validate translation attribute instructions before processing | Accepted | Prevents errors caused by incomplete translation attribute instructions | src/app.js; malformed-input regression test not separately recorded |

## 8. Debugging Results

### 8.1 Accessibility Localization

Four previously untranslated accessibility labels
were identified:

- Main navigation.
- Language selection.
- Technical skills.
- Personal interests.

Corresponding translation keys were added for
Kazakh, Russian and English.

Manual verification confirmed that the accessibility
labels switch correctly.

Result: PASS.

### 8.2 LocalStorage Failure Handling

The previous mobile menu implementation retrieved
the selected language directly from LocalStorage.

An independent activeLang variable was introduced
to maintain the current language during runtime.

The student reported successful regression checks
after the correction.

Result: PASS.

### 8.3 Defensive Validation

Translation attribute instructions are now validated
before accessing their attribute names and dictionary
paths.

This reduces the risk of runtime errors caused by
malformed instructions.

The specific malformed-input edge case was not
separately tested.

## 9. Refactoring Results

The duplicated mobile menu localization logic was
extracted into a reusable updateMenuLabel() function.

Both applyTranslations() and setMenu() now use
the shared helper.

The refactoring follows the DRY principle and
improves separation of responsibilities.

The existing architecture, visual design,
translation dictionaries and testing markers
were not intentionally changed.

No new dependencies were introduced.

## 10. Automated Verification

Production build command:

    npm run build

Observed results:

| Metric | Result |
|---|---|
| Vite version | 5.4.21 |
| Build duration | 682 ms |
| Generated HTML | 15.85 kB |
| Generated CSS | 8.23 kB |
| Profile image | 204.76 kB |
| Favicon | 0.25 kB |
| Build status | PASS |

Vite reported warnings about non-module JavaScript
scripts.

The existing build configuration provides a separate
mechanism for copying app.js and translations.js.

The warnings did not prevent the production build.

Final generated-script inspection and complete
post-refactoring browser regression results must
be recorded separately.

## 11. Requirements and Testing Markers

The original source inspection confirmed the
following required testing markers:

- lang-kk
- lang-ru
- lang-en
- menu

The eight required section markers are:

- intro
- education
- subjects
- activities
- projects
- plans
- contact
- privacy

The debugging and refactoring changes do not
intentionally remove or rename these markers.

Final source and hosted verification should
confirm their continued presence.

## 12. Security and Privacy Review

The website uses a static client-side architecture.

The reviewed implementation does not contain
authentication, registration, payment processing,
contact forms or analytics.

LocalStorage is used for language preferences.

Targeted source and repository inspection did not
identify exposed credentials, API keys or tokens.

This inspection does not constitute a complete
security audit of the entire Git history.

The website must be deployed using HTTPS.

## 13. Human Verification

The student performed manual verification of:

- Language switching in all three languages.
- Language preference persistence.
- Desktop and mobile responsiveness.
- Keyboard navigation.
- Accessibility label localization.
- LocalStorage failure handling.
- Image and resource loading.
- Browser compatibility.
- Independent visitor feedback.
- Targeted security checks.

AI recommendations were evaluated against project
requirements and available verification evidence.

AI-generated claims were not automatically treated
as verified test results.

## 14. Responsible AI Usage

AI tools supported requirements analysis,
implementation, testing, debugging and refactoring.

The student remains responsible for reviewing
generated code, verifying functionality and
approving changes.

No unnecessary backend services or additional
dependencies were introduced.

The project documentation distinguishes confirmed
results from potential issues and pending checks.

## 15. Release Readiness

Decision: Ready for deployment testing with conditions.

The core website functionality has passed the
reported manual checks, and the latest production
build completed successfully.

The following conditions remain:

- Complete the previous high school information.
- Confirm final generated JavaScript artifacts.
- Complete post-refactoring regression verification.
- Verify the public HTTPS website.
- Confirm hosted language switching and mobile layout.
- Record the final Git commit and release tag.

Final release approval depends on the completion
of these checks during Task 8.

## 16. Conclusion

The AI-assisted workflow supported the development
and improvement of the multilingual portfolio website.

Confirmed accessibility and reliability defects
were corrected.

The refactoring reduced duplicated logic while
preserving the existing static architecture.

The project is ready to proceed to deployment
testing, subject to the documented remaining
requirements and verification activities.