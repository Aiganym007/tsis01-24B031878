Create a professional, responsive, multilingual personal portfolio website for a KBTU student as part of the Software Engineering TSIS #01 assignment.

## 1. Project purpose

The website should present the student's educational background, academic subjects, interests, achievements, academic projects, future plans, and professional contact information.

Project title: Multilingual Personal Portfolio Website.

## 2. Technical architecture

Use plain HTML5, CSS3, and vanilla JavaScript.

Create the following files:

- index.html
- styles.css
- app.js
- translations.js
- assets/ for approved local resources, if necessary.

Keep content, presentation, and application logic separate.

The website must work on static InfinityFree hosting without requiring Node.js, a backend, a database, or authentication.

Do not use React, TypeScript, Tailwind CSS, external UI frameworks, unnecessary npm packages, external APIs, or paid services.

## 3. Website structure

Create a single-page website with exactly these eight main content sections:

1. Introduction
2. Education
3. Completed Subjects
4. Activities and Achievements
5. Academic Projects
6. Future Plans
7. Contact
8. Privacy

Use semantic HTML elements, including header, nav, main, section, and footer.

Provide clear navigation links to each section.

## 4. Mandatory automated testing markers

The following attributes are required by the university's automated browser tests. Preserve them exactly.

Language buttons:

- data-testid="lang-kk"
- data-testid="lang-ru"
- data-testid="lang-en"

If a mobile navigation menu is implemented, its toggle button must have data-testid="menu".

The eight main sections must have these exact attributes:

- data-section="intro"
- data-section="education"
- data-section="subjects"
- data-section="activities"
- data-section="projects"
- data-section="plans"
- data-section="contact"
- data-section="privacy"

Do not rename or remove these attributes.

## 5. Multilingual functionality

Support Kazakh (kk), Russian (ru), and English (en).

Translate all essential content, navigation labels, headings, buttons, accessible labels, page titles, and relevant metadata.

Store translations in translations.js.

When the visitor selects a language:

- Update all visible translatable content.
- Update the HTML lang attribute to kk, ru, or en.
- Update the page title and description.
- Keep the visitor on the same page.
- Save the selected language in LocalStorage.
- Restore the saved language after reloading.
- Continue working if LocalStorage is unavailable.

Use English as the default language.

## 6. Visual design

Create an elegant, modern, minimalist student portfolio.

Use a warm off-white background, dark navy text, muted beige accents, readable typography, subtle borders, and generous spacing.

Include:

- A clean header with navigation and language buttons.
- A professional introduction section.
- An education timeline.
- Academic subject cards.
- Activities and achievements cards.
- Academic project cards.
- A future plans section.
- Professional contact links.
- A clear privacy statement and footer.

Avoid excessive animations, decorative clutter, and unnecessary visual effects.

## 7. Responsive design and accessibility

The website must work on desktop, tablet, and mobile screens.

At a viewport width of 375 pixels, there must be no horizontal scrolling.

Ensure:

- Keyboard-accessible navigation and buttons.
- Visible keyboard focus indicators.
- Readable color contrast.
- Accessible mobile navigation.
- Appropriate alt text for every image.
- UTF-8 character encoding.
- A viewport meta tag.
- Meaningful page titles.

## 8. Academic projects and content integrity

Prepare project cards for:

- Smart Campus Room Availability Checker.
- LitBook — Flutter team project.

Do not invent project results, grades, certificates, employment experience, achievements, school names, or personal details.

Use clearly identified temporary content only where student-approved information is unavailable. Report all temporary content that requires replacement.

Do not generate fake GitHub or LinkedIn URLs.

Do not use stock photographs or external copyrighted assets. Use simple CSS-based decorative elements instead.

## 9. Privacy and security

Do not include:

- Personal phone numbers.
- Home addresses.
- Student identification numbers on the public website.
- Passwords, tokens, API keys, or hosting credentials.
- Contact forms that do not actually work.
- Authentication or registration.
- Analytics, tracking scripts, or personal data collection.

LocalStorage must be used only for language preference.

## 10. Acceptance criteria

The website must contain all eight required sections.

All three language buttons must work correctly.

The HTML lang attribute must match the selected language.

Navigation must lead to the correct sections.

Language preference must persist after reload when storage is available.

The website must remain functional when storage is unavailable.

The layout must work at 375px without horizontal scrolling.

The website must contain no broken essential links or missing assets.

## 11. Final output

Generate the first usable implementation.

After implementation, provide:

- A list of generated files.
- A brief architecture explanation.
- Implemented functionality.
- Remaining temporary content.
- Any dependencies introduced.
- Known limitations.
- Instructions for running and deploying the static website.

Do not claim that tests passed unless they were actually executed.

Do not deploy the website or modify external repositories automatically.