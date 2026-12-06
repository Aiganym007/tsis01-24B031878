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

## 13. Requirements Traceability Matrix

The requirements traceability matrix establishes a connection
between the acceptance criteria defined during requirements
analysis and the corresponding verification activities.

| Acceptance Criterion | Description | Test ID | Result |
|---|---|---|---|
| AC-01 | Complete Kazakh language version | T-01 | PASS |
| AC-02 | Complete Russian language version | T-02 | PASS |
| AC-03 | Complete English language version | T-03 | PASS |
| AC-04 | Accurate personal introduction | T-04 | PASS |
| AC-05 | University, major and previous school | T-05 | FAIL |
| AC-06 | Accurate academic subject descriptions | T-06 | PASS |
| AC-07 | Verified activities and achievements | T-07 | PASS |
| AC-08 | Accurate academic project information | T-08 | PASS |
| AC-09 | Future study and career plans | T-09 | PASS |
| AC-10 | Functional professional contact links | T-10 | PASS |
| AC-11 | Clear privacy statement | T-11 | PASS |
| AC-12 | Correct section navigation | T-12 | PASS |
| AC-13 | Responsive layout at 375px | T-13 | PASS |
| AC-14 | Language preference persistence | T-14 | PASS |
| AC-15 | Graceful browser storage failure | T-15 | FAIL |
| AC-16 | Keyboard-accessible navigation | T-16 | PASS |
| AC-17 | Functional published project link | T-17 | PASS |
| AC-18 | Correct HTML language declaration | T-18 | PASS |

All 18 acceptance criteria are mapped to corresponding
test scenarios.

Additional tests cover character encoding, metadata,
browser compatibility, security, asset loading,
automated testing markers and deployment verification.

## 14. Manual User Acceptance Testing

### 14.1 Objective

The objective of user acceptance testing is to evaluate
the usability, accessibility, and functionality of the
website from the perspective of an independent visitor.

### 14.2 Participant Information

- Participant ID: P-01
- Role: Independent website visitor
- Test date: Pending
- Device: Pending
- Browser: Pending

### 14.3 User Acceptance Test Results

| ID | User task | Expected result | Actual result | Status |
|---|---|---|---|---|
| UAT-01 | Find student information | Introduction is easy to find | Pending | Pending |
| UAT-02 | Switch to Kazakh | Kazakh content is displayed | Pending | Pending |
| UAT-03 | Switch to Russian | Russian content is displayed | Pending | Pending |
| UAT-04 | Switch to English | English content is displayed | Pending | Pending |
| UAT-05 | Find academic projects | Projects are easy to locate | Pending | Pending |
| UAT-06 | Find professional contacts | Contact links are accessible | Pending | Pending |
| UAT-07 | Open mobile version | Mobile interface is usable | Pending | Pending |
| UAT-08 | Reload the website | Language preference is preserved | Pending | Pending |

### 14.4 Participant Feedback

| Question | Feedback |
|---|---|
| Was the website easy to navigate? | Pending |
| Was the language selector easy to use? | Pending |
| Were any problems identified? | Pending |
| Suggested improvements | Pending |

### 14.5 Privacy Considerations

The participant is identified using an anonymous ID.
No unnecessary personal information is collected.

The results will be updated after the independent
user testing session.

## 15. Security and Dependability Review

### 15.1 Security Scope

The website uses a static client-side architecture
based on HTML, CSS, and JavaScript.

Authentication, database storage, payment processing,
and contact forms are outside the project scope.

Browser LocalStorage is used to preserve the selected
language preference.

### 15.2 Security Checklist

| ID | Security area | Actual result | Status |
|---|---|---|---|
| SEC-01 | HTTPS | Public hosting verification not yet performed | Pending |
| SEC-02 | Secret handling | No credentials or API keys found in inspected source | PASS |
| SEC-03 | Personal information | No unnecessary private information found during static inspection | PASS |
| SEC-04 | Authentication | No authentication implementation | N/A |
| SEC-05 | Form input validation | No user-input forms | N/A |
| SEC-06 | Language input validation | Requires additional verification | Pending |
| SEC-07 | Browser storage | Language preference mechanism identified | PASS |
| SEC-08 | Graceful failure | Mobile menu localization issue identified | FAIL |
| SEC-09 | External resources | No insecure HTTP assets found | PASS |
| SEC-10 | Source backup | Git repository used; complete source backup requires verification | Pending |
| SEC-11 | Dependencies | Only Vite development dependency found | PASS |
| SEC-12 | Visitor privacy | No analytics or tracking found in inspected source | PASS |
| SEC-13 | External link protection | noopener noreferrer attributes present | PASS |
| SEC-14 | Git history | Credential inspection of commit history remains necessary | Pending |

### 15.3 Dependability Measures

The project uses version control to preserve development
history and support recovery of previous source versions.

JavaScript syntax verification and production build
execution completed successfully.

LocalStorage read and write operations are protected
by try/catch exception handling.

However, an additional runtime language state is
required to ensure consistent mobile menu localization
when browser storage is unavailable.

### 15.4 Dependency Management

The dependency inspection identified Vite 5.4.21
as the only top-level dependency.

Vite is used as a development and build tool.

No unnecessary runtime dependencies were identified.

### 15.5 Privacy Protection

The website does not implement authentication,
contact forms, analytics, or tracking mechanisms.

External professional links use the
rel="noopener noreferrer" attribute.

No exposed credentials, API keys, or tokens were
identified in the inspected source files.

### 15.6 Security Limitations

The security assessment is based on static source
inspection performed by Bolt.new.

Git commit history and the final hosted environment
require separate verification.

HTTPS availability and hosted resource loading will
be verified after deployment to InfinityFree.

## 16. Defect Register

| Defect ID | Description | Related test | Severity | Status | Corrective action |
|---|---|---|---|---|---|
| D-01 | Previous school information is missing | T-05 | Medium | Open | Add verified previous school information |
| D-02 | Four accessibility labels remain English-only | T-31 | Medium | Open | Localize all accessibility labels |
| D-03 | Mobile menu label may revert to English when LocalStorage is unavailable | T-15 | Medium | Open | Maintain active language in a runtime variable |

### 16.1 Defect D-01: Incomplete Education Information

The education section does not contain previous-school
information.

This is an incomplete content requirement rather
than a technical implementation failure.

Verified previous-school information must be provided
before the requirement can be considered satisfied.

### 16.2 Defect D-02: Incomplete Accessibility Localization

Static inspection identified four accessibility
labels that remain in English after language switching:

- Main navigation
- Language selection
- Technical skills
- Personal interests

Although visible website content is translated,
these labels remain inconsistent for screen-reader users.

The proposed correction is to add localized accessibility
labels to the translation dictionaries and update them
dynamically when the selected language changes.

### 16.3 Defect D-03: LocalStorage Fallback

The language-switching mechanism handles LocalStorage
exceptions.

However, the mobile menu reads the selected language
from LocalStorage again.

When storage is unavailable, the mobile menu label
may revert to English while the rest of the website
remains translated.

The proposed correction is to maintain the active
language in a runtime JavaScript variable.

LocalStorage should only be responsible for persistence,
not normal interface behavior.

### 16.4 Build Warning

The production build completed successfully with a
non-blocking warning concerning non-module scripts.

According to the automated testing report, both
JavaScript files are copied into the production output.

No build failure was observed.

### 16.5 Corrective Action Plan

The confirmed technical defects will be corrected
during the debugging stage.

Regression testing will be performed after the fixes.

Defect statuses will be updated only after the
corresponding corrections have been verified.

## 17. Automated Testing Results

### 17.1 Testing Environment

- Testing tool: Bolt.new
- Testing date: December 6, 2026
- Testing approach: Read-only automated checks and static inspection
- Build tool: Vite 5.4.21
- Source modifications during testing: None

### 17.2 JavaScript Syntax Verification

Command:

    node --check app.js && node --check translations.js

Actual output:

    (no output)
    (exit 0)

Result: PASS.

No JavaScript syntax errors were reported.

### 17.3 Production Build

Command:

    npm run build

Actual output:

    vite v5.4.21 building for production...
    <script src="translations.js"> in "/index.html" can't be bundled without type="module" attribute
    <script src="app.js"> in "/index.html" can't be bundled without type="module" attribute
    transforming...
    ✓ 2 modules transformed.
    rendering chunks...
    computing gzip size...
    dist/assets/favicon-B1ONM9ot.svg     0.25 kB
    dist/index.html                     15.65 kB
    dist/assets/profile-CmO1zGE6.jpeg  204.76 kB
    dist/assets/index-CuchAevD.css       8.23 kB
    ✓ built in 66ms
    (exit 0)

Result: PASS with a non-blocking warning.

The production build completed successfully in
66 milliseconds.

### 17.4 Translation Consistency

Actual output:

    translation keys: 82 per language
    textKeyCount: 78
    attributeKeyCount: 1
    missing: []

Result: PASS.

All three translation dictionaries contain matching
keys, and every existing HTML translation key resolves
to a non-empty value.

However, four static accessibility labels require
additional localization.

### 17.5 Dependency Inspection

Command:

    npm ls --depth=0

Actual output:

    vite-starter@0.0.0 /
    `-- vite@5.4.21

Result: PASS.

Only Vite was identified as a development dependency.

### 17.6 Asset Inspection

The profile photograph was identified as a valid
local JPEG image.

| Property | Actual result |
|---|---|
| File path | assets/profile.jpeg |
| Format | JPEG |
| Dimensions | 1167 x 1600 pixels |
| File size | 204762 bytes |
| Production image | Present |
| Production stylesheet | Present |
| Production favicon | Present |
| JavaScript files | Present |

Result: PASS for static asset inspection.

### 17.7 Automated Verification Summary

| Check | Expected result | Actual result | Status |
|---|---|---|---|
| JavaScript syntax | No syntax errors | Exit code 0 | PASS |
| Production build | Successful build | Completed in 66 ms | PASS |
| Translation dictionaries | Matching translation keys | 82 keys per language | PASS |
| Missing translation keys | No missing keys | 0 missing keys | PASS |
| Language and menu markers | All four markers present | 4 of 4 present | PASS |
| Content section markers | All eight markers present | 8 of 8 present | PASS |
| Profile image | Valid local image | Valid JPEG image | PASS |
| Build assets | Required output files present | Required files found | PASS |
| Runtime dependencies | No unnecessary runtime packages | None identified | PASS |
| UTF-8 encoding | Correct character encoding | UTF-8 declaration present | PASS |
| Metadata | Localized title and description | Translation entries and update logic present | PASS |
| HTML language attribute | Dynamic language declaration | Update logic present | PASS |
| Internal navigation | Valid navigation targets | All targets found | PASS |
| Image alternative text | Meaningful alternative text | Alternative text present | PASS |
| Accessibility localization | All labels translated | Four English-only labels | FAIL |
| Storage failure handling | Consistent localized interface | Mobile menu fallback issue identified | FAIL |

### 17.8 Automated Testing Summary

| Metric | Result |
|---|---|
| Automated verification checks | 16 |
| Passed checks | 14 |
| Failed checks | 2 |
| Confirmed technical defects | 2 |
| Production build | Successful |
| Missing translation keys | 0 |
| Source files modified | 0 |

### 17.9 Browser Compatibility and Testing Limitations

Automated browser testing was unavailable because
the AI execution environment did not contain a
supported browser executable or browser automation
dependency.

The following browser-dependent checks were not
executed by Bolt.new:

- Interactive language switching.
- Live metadata and HTML language updates.
- Keyboard navigation and focus movement.
- Mobile menu interaction.
- LocalStorage-disabled behavior.
- Responsive layout at 375px.
- Actual external link opening.

Previously completed student manual tests are
documented separately in Sections 1–12.

Additional browser compatibility, storage failure,
and resource loading tests remain necessary.

### 17.10 Conclusion

The automated testing confirmed successful JavaScript
syntax verification, production build execution,
translation dictionary consistency, mandatory website
markers, and static asset availability.

Two technical quality defects were identified:

1. Incomplete accessibility localization.
2. Inconsistent mobile menu localization when
   LocalStorage is unavailable.

Both defects require corrective action and regression
testing before the final release.

### 17.11 Evidence

- [Testing prompt](evidence/testing-prompt.md)
- [Complete testing output](evidence/testing-output.md)
