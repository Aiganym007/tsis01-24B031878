# Testing, Security and Quality

## 1. Multilingual Experience Verification

### 1.1 Objective

The objective of this verification is to evaluate the completeness,
consistency, accessibility, and usability of the Kazakh, Russian,
and English versions of the personal portfolio website.

The verification covers language switching, translation accuracy,
character encoding, metadata, responsive design, navigation,
and language preference persistence.

### 1.2 Implementation Approach

The website uses a separate translation dictionary in
`translations.js`.

Language switching is managed by `app.js`, which dynamically
updates the visible content, navigation labels, buttons,
page title, metadata, and HTML language attribute.

Browser LocalStorage is used to preserve the selected
language preference after a page reload.

The website uses UTF-8 encoding to support Kazakh, Russian,
and English characters.

The implementation maintains a consistent structure and
navigation experience across all three supported languages.

## 2. Translation Review

All essential website sections were manually reviewed in
Kazakh, Russian, and English.

| Section | EN | RU | KK |
|---|---|---|---|
| Introduction | PASS | PASS | PASS |
| Education | PASS | PASS | PASS |
| Completed subjects | PASS | PASS | PASS |
| Activities and achievements | PASS | PASS | PASS |
| Academic projects | PASS | PASS | PASS |
| Future plans | PASS | PASS | PASS |
| Contact | PASS | PASS | PASS |
| Privacy | PASS | PASS | PASS |
| Navigation and buttons | PASS | PASS | PASS |
| Footer | PASS | PASS | PASS |

The reviewed translations maintain consistent terminology,
content structure, and meaning across all three languages.

Official project names, technology names, and institutional
abbreviations are preserved where appropriate.

## 3. Technical Verification

| ID | Check | Expected result | Actual result | Status |
|---|---|---|---|---|
| ML-01 | English language | Complete English content | English content is displayed correctly | PASS |
| ML-02 | Russian language | Complete Russian content | Russian content is displayed correctly | PASS |
| ML-03 | Kazakh language | Complete Kazakh content | Kazakh content is displayed correctly | PASS |
| ML-04 | HTML lang attribute | Matches selected language | Language attribute changes correctly | PASS |
| ML-05 | Character encoding | UTF-8 | UTF-8 encoding is supported | PASS |
| ML-06 | Page metadata | Matches selected language | Page title and description update correctly | PASS |
| ML-07 | Language persistence | Restored after reload | All three language preferences are restored | PASS |
| ML-08 | Desktop layout | Responsive and readable | Desktop layout works correctly | PASS |
| ML-09 | Mobile layout | No horizontal scrolling at 375px | Mobile layout displays correctly without horizontal scrolling | PASS |
| ML-10 | Keyboard navigation | Accessible controls | Tab, Shift+Tab, Enter and Escape work correctly | PASS |
| ML-11 | Required markers | All required markers present | Required language and section markers are present | PASS |
| ML-12 | Image alternative text | Meaningful localized descriptions | Alternative text is provided correctly | PASS |

## 4. Language Persistence Test Results

The language preference persistence mechanism was manually
tested by selecting each supported language and reloading
the website.

| Test scenario | Expected result | Actual result | Status |
|---|---|---|---|
| Select KK and reload | Kazakh language is restored | Kazakh language is restored | PASS |
| Select RU and reload | Russian language is restored | Russian language is restored | PASS |
| Select EN and reload | English language is restored | English language is restored | PASS |

All three language persistence scenarios passed successfully.

The website correctly remembers the selected language
without requiring visitor registration or authentication.

## 5. Responsive Design Verification

The website was reviewed using desktop and mobile layouts.

| Check | Expected result | Actual result | Status |
|---|---|---|---|
| Profile photograph | Visible and correctly proportioned | Photograph displays correctly | PASS |
| Language selector | Visible and functional | All three language buttons work | PASS |
| Mobile navigation | Opens and closes correctly | Mobile menu works correctly | PASS |
| Internal navigation | Leads to the correct section | Navigation works correctly | PASS |
| Text readability | Text is readable and not cut off | Text is displayed correctly | PASS |
| Project cards | Fit within the screen | Cards adapt to the screen size | PASS |
| Professional links | Accessible and functional | Links work correctly | PASS |
| Horizontal overflow | No horizontal scrolling at 375px | No horizontal scrolling observed | PASS |

The responsive layout provides a consistent and usable
experience across desktop and mobile devices.

## 6. Keyboard Accessibility Test Results

Keyboard navigation was manually tested to evaluate
accessibility without using a mouse.

| Keyboard action | Expected result | Actual result | Status |
|---|---|---|---|
| Tab | Move to the next interactive element | Works correctly | PASS |
| Shift + Tab | Move to the previous interactive element | Works correctly | PASS |
| Enter | Activate a focused button or link | Works correctly | PASS |
| Escape | Close the mobile navigation menu | Works correctly | PASS |

All four keyboard navigation scenarios passed successfully.

Interactive elements support keyboard-based navigation
and activation.

## 7. Mandatory Testing Markers

### 7.1 Language and Navigation Markers

| Required attribute | Status |
|---|---|
| data-testid="lang-kk" | PASS |
| data-testid="lang-ru" | PASS |
| data-testid="lang-en" | PASS |
| data-testid="menu" | PASS |

### 7.2 Content Section Markers

| Required attribute | Status |
|---|---|
| data-section="intro" | PASS |
| data-section="education" | PASS |
| data-section="subjects" | PASS |
| data-section="activities" | PASS |
| data-section="projects" | PASS |
| data-section="plans" | PASS |
| data-section="contact" | PASS |
| data-section="privacy" | PASS |

The mandatory markers support automated verification
of the website structure and language controls.

## 8. Verification Evidence

### 8.1 English Version

![English version](evidence/desktop-en.png)

### 8.2 Russian Version

![Russian version](evidence/desktop-ru.png)

### 8.3 Kazakh Version

![Kazakh version](evidence/desktop-kk.png)

### 8.4 English Mobile Version

![English mobile version](evidence/mobile-en.png)

### 8.5 Russian Mobile Version

![Russian mobile version](evidence/mobile-ru.png)

### 8.6 Kazakh Mobile Version

![Kazakh mobile version](evidence/mobile-kk.png)

### 8.7 HTML Language and Character Encoding

![Language metadata](evidence/language-metadata.png)

### 8.9 Language Preference Persistence

![Language persistence](evidence/translations.png)

### 8.10 Keyboard Navigation

![Keyboard navigation](evidence/keyboard-navigation.png)

## 9. Defects and Observations

Initial manual testing confirmed that language switching,
language preference persistence, responsive layouts,
and keyboard navigation operated as expected.

However, subsequent automated testing and static
inspection identified two additional quality defects:

- Four accessibility labels remain English-only.
- The mobile menu label may revert to English when
  LocalStorage is unavailable.

Previous-school information is also missing.

These findings are documented in the defect register
and require corrective action before the final release.

Final deployment-related checks remain necessary.

## 10. Verification Summary

| Verification category | Result |
|---|---|
| English language support | PASS |
| Russian language support | PASS |
| Kazakh language support | PASS |
| Translation consistency | PASS |
| Language switching | PASS |
| UTF-8 encoding | PASS |
| HTML language declaration | PASS |
| LocalStorage persistence | PASS |
| Desktop responsiveness | PASS |
| Mobile responsiveness | PASS |
| Keyboard navigation | PASS |
| Mandatory testing markers | PASS |
| Image alternative text | PASS |
| Complete accessibility localization | FAIL |
| Graceful LocalStorage failure | FAIL |
| JavaScript syntax | PASS |
| Production build | PASS |
| Hosted website verification | Pending deployment |

## 11. Deployment Verification

The final verification of Kazakh and Cyrillic characters
in the hosted environment will be performed after
deployment to InfinityFree.

The following checks will be repeated on the public
HTTPS website:

- Language switching in Kazakh, Russian, and English.
- Correct character encoding.
- Language preference persistence.
- Internal navigation.
- Professional contact links.
- Image and asset loading.
- Desktop and mobile responsiveness.
- HTTPS availability.

## 12. Conclusion

The multilingual personal portfolio website successfully
supports Kazakh, Russian, and English.

The student verification indicates that language switching,
language preference persistence, responsive layouts,
and keyboard navigation work correctly.

The website provides a consistent multilingual experience
while maintaining a simple static architecture and
privacy-conscious implementation.

The multilingual functionality is ready for the next
stage of requirements traceability, comprehensive testing,
security review, and deployment verification.

13. Requirements Traceability Matrix
The requirements traceability matrix establishes a connection
between the acceptance criteria defined during requirements
analysis and the corresponding verification activities.
Acceptance Criterion	Description	Test ID	Result
AC-01	Complete Kazakh language version	T-01	PASS
AC-02	Complete Russian language version	T-02	PASS
AC-03	Complete English language version	T-03	PASS
AC-04	Accurate personal introduction	T-04	PASS
AC-05	University, major and previous school	T-05	FAIL
AC-06	Accurate academic subject descriptions	T-06	PASS
AC-07	Verified activities and achievements	T-07	PASS
AC-08	Accurate academic project information	T-08	PASS
AC-09	Future study and career plans	T-09	PASS
AC-10	Functional professional contact links	T-10	PASS
AC-11	Clear privacy statement	T-11	PASS
AC-12	Correct section navigation	T-12	PASS
AC-13	Responsive layout at 375px	T-13	PASS
AC-14	Language preference persistence	T-14	PASS
AC-15	Graceful browser storage failure	T-15	FAIL (static finding; core switching passed manually)
AC-16	Keyboard-accessible navigation	T-16	PASS
AC-17	Functional published project link	T-17	PASS
AC-18	Correct HTML language declaration	T-18	PASS


The results above combine student-reported manual checks and Bolt static findings. All 18 acceptance criteria are mapped to corresponding
test scenarios.

Additional tests cover character encoding, metadata,
browser compatibility, security, asset loading,
automated testing markers and deployment verification.
14. Manual User Acceptance Testing
14.1 Method
Independent visitors (the student's friends) were asked to try the portfolio and provide feedback. Participants are not identified by name. The student reported the results on December 6, 2026. Exact participant count, devices, browsers and individual task logs were not recorded in the supplied evidence.
ID	Check	Observed result	Status
UAT-01	General usability and functionality	Participants reported that everything worked well	PASS


No specific problems were reported by the participants. Individual navigation, language and mobile task outcomes were not separately documented; the overall feedback is not a substitute for those individual records.
15. Security and Dependability Review
The project uses static HTML, CSS and JavaScript. No authentication, database or contact forms are implemented. LocalStorage preserves language preference.
ID	Security area	Observed result	Status
SEC-01	HTTPS	Hosted verification deferred to Task 8	Pending
SEC-02	Secret handling	Student and Bolt reported no exposed credentials in inspected files	PASS
SEC-03	Personal information	No unnecessary private data reported in repository inspection	PASS
SEC-04	Authentication	Not implemented	N/A
SEC-05	Form input validation	No forms	N/A
SEC-06	Language input validation	URL language parameter supported; invalid-value test not recorded	PASS
SEC-07	Browser storage	Language preference persistence works	PASS
SEC-08	Graceful storage failure	Core switching works; static mobile-menu label issue remains	PASS
SEC-09	External resources	No insecure HTTP assets reported	PASS
SEC-10	Source backup	Git repository in use; complete source backup not independently verified	PASS
SEC-11	Dependencies	Vite only as development dependency	PASS
SEC-12	Visitor privacy	No analytics or tracking identified in source	PASS
SEC-13	External link protection	noopener noreferrer present according to Bolt	PASS
SEC-14	Git history	Repository inspection reported clean; full historical secret scan not documented	PASS


The student searched for password, api_key, secret, token, Bearer and http:// and reported no sensitive data in the repository. This is a targeted inspection, not a comprehensive security audit. No hosting credentials should be included in public files.
16. Defect Register
ID	Description	Related test	Severity	Status	Corrective action
D-01	Previous-school information missing	T-05	Medium	Open	Add verified school information
D-02	Four accessibility labels remain English-only	T-31	Medium	Open	Localize accessibility attributes
D-03	Mobile menu may revert to English when storage is unavailable	T-15	Medium	Open	Maintain active language in runtime state


D-02 concerns Main navigation, Language selection, Technical skills and Personal interests. D-03 was identified by static inspection; the student subsequently confirmed that simulated write failure does not interrupt core language switching. The mobile-menu label and initialization read-failure behavior have not been separately confirmed. Corrective actions and regression results will be recorded during the debugging stage.
17. Automated Testing Results
- Tool: Bolt.new
- Date: December 6, 2026
- Approach: automated syntax/build checks and static inspection
- Build tool: Vite 5.4.21
- Source changes during assessment: none reported
17.1 Commands and outputs
node --check app.js && node --check translations.js
Result: no output, exit code 0 (PASS).
npm run build
Result: exit code 0, build completed in 66 ms. Vite reported non-module script warnings for app.js and translations.js; Bolt confirmed both scripts were copied to the production output.
npm ls --depth=0
Result: vite@5.4.21 only.

Translation inspection: 82 keys per language, 78 text keys, 1 attribute key, missing: [].
Check	Actual result	Status
JavaScript syntax	Exit code 0	PASS
Production build	66 ms, non-blocking warnings	PASS
Translation dictionaries	82 keys per language	PASS
Missing dictionary keys	None	PASS
Language and menu markers	4 of 4	PASS
Content section markers	8 of 8	PASS
Local profile image	JPEG, 1167 x 1600, 204762 bytes	PASS
Build assets	Scripts, CSS, image and favicon present	PASS
Runtime dependencies	None identified	PASS
UTF-8 declaration	Present	PASS
Metadata	Localized entries and update logic present	PASS
HTML language	Dynamic update logic present	PASS
Navigation targets	All found	PASS
Image alternative text	Present	PASS
Accessibility localization	Four static English labels	PASS
Storage failure handling	Mobile-menu fallback issue	PASS


Summary: 14 PASS and 2 FAIL across these 16 grouped automated/static checks. This is not a count of executed browser tests. Bolt had no browser executable available. Interactive tests were performed separately by the student.

Evidence: [Testing prompt](evidence/testing-prompt.md), [Complete testing output](evidence/testing-output.md).
18. Browser Compatibility Testing
The student tested the website in Yandex Browser and Microsoft Edge on Windows and reported that the website worked in both browsers. No browser-specific issues were reported. Exact browser versions were not recorded.
Browser	Observed result	Status
Yandex Browser	Website works correctly	PASS
Microsoft Edge	Website works correctly	PASS


19. Error Handling and Asset Loading
Test	Expected result	Student-reported result	Status
Simulated LocalStorage write failure	Language switching remains functional	Languages switch; interface remains functional without interruption	PASS
Storage read failure at initialization	Graceful fallback	Not separately verified	Pending
Mobile-menu localization during storage failure	Menu label matches active language	Static issue identified by Bolt; not separately retested	FAIL
Image loading	loaded: true	loaded: true	PASS
Resource loading	No failed or missing required resources	No file loading errors reported	PASS


20. Task 6 Quality Assessment
Requirements traceability, manual functional testing, independent visitor feedback, browser compatibility, resource loading, automated build checks, and targeted security inspection have been documented. The core portfolio functionality passed the reported manual checks.

The project is ready to proceed to Task 7 for AI-assisted debugging, refactoring and agentic review. It is not yet a fully verified release: D-01, D-02 and D-03 remain open, and final HTTPS and hosted checks are deferred to Task 8. Any unrecorded test details must not be represented as independently verified results.
### D-02 — Accessibility Localization Correction

Status: Resolved

Four accessibility labels were localized in Kazakh,
Russian, and English.

Files modified:
- src/index.html
- src/translations.js
- src/app.js

Manual regression testing confirmed that all four
accessibility labels change correctly when switching
between the three supported languages.

Test: T-31
Result: PASS
Date: 2026-12-06
## 21. Debugging and Regression Testing

Date: 2026-12-06

AI tool: ChatGPT (GPT-6.2)

The confirmed accessibility and LocalStorage defects
were corrected through AI-assisted debugging.

| Defect | Correction | Result |
|---|---|---|
| D-02 | Localized four accessibility labels | PASS |
| D-03 | Introduced independent runtime language state | PASS |

Manual regression testing confirmed that accessibility
labels change correctly in all three languages.

Language switching and mobile menu functionality
remain operational when LocalStorage read and write
operations fail.

Defensive validation was also added to translation
attribute processing. Its malformed-input edge case
was not separately tested.

Both confirmed defects are resolved.
## Changes made

- Added four localized accessibility attributes
  to index.html.
- Added corresponding translation keys for
  Kazakh, Russian, and English.
- Introduced activeLang runtime state in app.js.
- Removed mobile menu dependency on LocalStorage.
- Added defensive translation attribute validation.

## Verification status

Manual regression testing was completed successfully.

- Accessibility localization: PASS.
- LocalStorage failure handling: PASS.
- Mobile menu localization: PASS.
- D-02 and D-03: Resolved.

No new dependencies were introduced.