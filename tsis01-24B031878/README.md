# Multilingual Personal Portfolio Website

**Student:** Aiganym Marat  
**Student ID:** 24B031878  
**University:** Kazakh-British Technical University  
**Program:** Information Systems  
**Course:** Software Engineering  
**Assignment:** TSIS #01

## 1. Project Overview

The Multilingual Personal Portfolio Website is a responsive academic portfolio designed to present my education, technical skills, interests, achievements, projects and future career plans.

Live website: https://aiganym-marat.ct.ws

The website supports Kazakh, Russian and English.

## 2. Main Features

- Three-language interface: KK, RU and EN.
- Responsive desktop and mobile layouts.
- Personal introduction and education.
- Academic subjects and learning outcomes.
- Activities, achievements and interests.
- Academic projects and technical skills.
- Future career plans.
- Professional GitHub and LinkedIn links.
- Privacy information.
- Language preference persistence.
- Accessible navigation and mobile menu.
- Graceful handling of browser storage failures.

## 3. Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- LocalStorage
- Bolt.new
- ChatGPT
- Git and GitHub
- InfinityFree

Vite was used during development in Bolt.new. The deployed website does not require Vite or additional runtime dependencies.

## 4. Project Structure

- src/index.html — semantic website structure.
- src/styles.css — responsive styling.
- src/app.js — language switching, storage and mobile menu.
- src/translations.js — multilingual content and metadata.
- src/assets/ — profile photograph and favicon.
- docs/ — requirements, design, testing and deployment documentation.
- ai/ — AI interaction records.
- submission/ — final submission documents.

## 5. Running Locally

Python 3 can be used to start a local static server from the repository root.

`python -m http.server 8000 --directory src`

Open http://localhost:8000 in a browser.

No database, authentication or API configuration is required.

## 6. Acceptance Criteria

The requirements baseline contains 10 functional requirements, 8 non-functional requirements, 10 user stories and 18 acceptance criteria.

Detailed requirements are available in docs/requirements.csv.

Test scenarios and traceability are documented in docs/tests.csv and docs/04_testing.md.

## 7. Testing

The project was evaluated using automated source checks, production build verification, manual functional testing, responsive testing, accessibility checks, browser compatibility checks and independent user feedback.

The final Vite production build completed successfully in 682 milliseconds.

All 12 hosted testing scenarios were reported as successful by the student.

## 8. Security and Privacy

The website does not include authentication, databases, analytics or personal information collection forms.

LocalStorage is used only to remember the selected language.

Professional contact links are provided without exposing unnecessary personal information.

## 9. Deployment

The website is hosted on InfinityFree.

The static source files are uploaded to the htdocs directory.

Public HTTPS URL: https://aiganym-marat.ct.ws

## 10. Known Limitations

- Previous school information is omitted.
- Detailed accessibility contrast measurements remain unverified.
- Full Git history secret auditing has not been independently verified.
- Hosting availability depends on the free hosting provider.
- No backend or authentication is implemented by design.

## 11. Release

Release tag: v1.0

Test credentials: Not required.

## 12. Author

Aiganym Marat

Kazakh-British Technical University, Information Systems, 2026.