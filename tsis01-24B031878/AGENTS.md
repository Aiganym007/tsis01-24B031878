# AGENTS.md

## 1. Project Purpose

Maintain the Multilingual Personal Portfolio Website developed for Software Engineering TSIS #01.

The website presents academic and professional information in Kazakh, Russian and English.

## 2. Architecture

The application uses a static client-side architecture.

- src/index.html — semantic HTML structure.
- src/styles.css — responsive presentation.
- src/app.js — application behavior.
- src/translations.js — multilingual dictionary.
- src/assets/ — local visual assets.

Do not introduce a backend, database or authentication without explicit approval.

## 3. Requirements and Acceptance Criteria

Preserve the requirements defined in docs/requirements.csv.

Maintain stable FR, NFR, US and AC identifiers.

Update docs/tests.csv whenever approved changes affect acceptance criteria.

## 4. Mandatory Testing Markers

Preserve the following data-testid values:

- lang-kk
- lang-ru
- lang-en
- menu

Preserve the following data-section values:

- intro
- education
- subjects
- activities
- projects
- plans
- contact
- privacy

## 5. Multilingual Requirements

- Support Kazakh, Russian and English.
- Maintain consistent translation dictionary keys.
- Translate navigation, content, metadata and accessibility labels.
- Update the HTML lang attribute.
- Preserve UTF-8 encoding.
- Preserve language preference persistence.
- Keep runtime language state independent of LocalStorage availability.

## 6. Accessibility and Responsive Design

- Use semantic HTML.
- Preserve keyboard navigation.
- Maintain visible focus indicators.
- Provide meaningful alternative text.
- Preserve reduced-motion support.
- Support a 375px mobile viewport without horizontal overflow.
- Verify color contrast before claiming accessibility compliance.

## 7. Coding Conventions

- Keep changes small and focused.
- Separate content, styling and behavior.
- Use descriptive names.
- Avoid duplicated logic.
- Use relative asset paths.
- Use textContent for translated text.
- Avoid unsafe HTML injection.
- Do not introduce unnecessary dependencies.

## 8. Safe Commands

The following commands may be used for local verification:

- `python -m http.server 8000 --directory src`
- `node --check src/app.js`
- `node --check src/translations.js`
- `git status`
- `git diff`

The Vite build command applies to the original Bolt development environment.

## 9. Privacy and Security

Never expose passwords, API keys, tokens or hosting credentials.

Do not publish private documents, home addresses, telephone numbers or unnecessary personal information.

Do not introduce tracking or personal data collection without explicit approval.

Use HTTPS for public website links.

## 10. Licensing and Ethical Requirements

Record asset ownership and permissions in LICENSES.md.

Do not fabricate academic achievements, qualifications, certificates or project contributions.

Do not introduce unlicensed third-party assets.

## 11. Verification Requirements

After modifying the website, verify:

- All three languages.
- HTML language attribute and metadata.
- Language persistence.
- Storage failure handling.
- Mobile menu.
- Desktop and mobile layouts.
- Keyboard navigation.
- Internal and external links.
- Image loading.
- Browser console.
- HTTPS deployment when applicable.

Record only tests that were actually executed.

## 12. Human Approval and Review

Human approval is required before changing project scope, adding dependencies, deleting important files, publishing changes or creating releases.

AI-generated recommendations must be evaluated before acceptance.

Do not fabricate AI exchanges, test results, teacher feedback or verification evidence.

Preserve existing functionality and document remaining limitations.