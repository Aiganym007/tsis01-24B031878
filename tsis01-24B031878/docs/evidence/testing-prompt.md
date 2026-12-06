Perform a read-only testing and quality assessment of the existing multilingual personal portfolio website for Software Engineering TSIS #01.

The project uses static HTML, CSS, vanilla JavaScript, a separate translation dictionary, and LocalStorage for language preferences.

Inspect the existing project files before running checks.

Verify the following:

1. Run JavaScript syntax checks and the existing production build command.
2. Compare the translation keys for Kazakh, Russian, and English. Identify missing or empty translations.
3. Verify all required language buttons: data-testid="lang-kk", data-testid="lang-ru", and data-testid="lang-en".
4. Verify the mobile menu marker and all eight required data-section markers: intro, education, subjects, activities, projects, plans, contact, and privacy.
5. Verify UTF-8 encoding, viewport metadata, localized page titles, meta descriptions, and dynamic HTML language updates.
6. Inspect language preference persistence and graceful failure when LocalStorage is unavailable.
7. Check internal navigation targets, image paths, alternative text, and external link configuration.
8. Inspect source files for exposed credentials, API keys, tokens, unnecessary personal information, insecure HTTP assets, and unnecessary dependencies.
9. Check whether the website contains forms, authentication, analytics, or unnecessary visitor data collection.
10. If browser testing is available, execute language switching, keyboard navigation, mobile layout at 375px, and storage failure tests.

Report the actual commands executed, their complete outputs, expected and observed results, PASS or FAIL status, confirmed defects, and limitations.

Clearly distinguish executed tests from static code inspection and unverified browser behavior.

Do not invent test results. Do not modify source files, install unnecessary dependencies, deploy the website, or change external repositories.

Provide a concise testing report with evidence and recommended next actions.