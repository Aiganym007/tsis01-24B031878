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

No functional defects were reported during the multilingual
and keyboard navigation verification.

Language switching, language preference persistence,
responsive layouts, and keyboard navigation operated
as expected according to the student verification.

The previous-school information is currently omitted
because the relevant personal information has not been
provided. This remains a content requirement limitation.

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
