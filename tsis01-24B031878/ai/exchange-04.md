---
id: 4
date: 2026-12-06
tool: ChatGPT
model: GPT6
stage: debugging
---

## Prompt summary

Review the existing multilingual portfolio source
files and correct the accessibility and LocalStorage
failure defects identified during AI-assisted testing.

The debugging stage was transferred from Bolt.new
to ChatGPT because the available Bolt AI quota
was exhausted.

## Exact prompt

The original interaction consisted of the student
providing the existing app.js, vite.config.js,
package.json, index.html, translations.js and
styles.css files for debugging.

The following is a reconstructed summary of the
original request, not a verbatim transcript:

Review the existing Multilingual Personal Portfolio
Website source code and correct the defects identified
during the previous AI-assisted testing stage.

Fix the untranslated accessibility labels and
incorrect mobile menu localization when LocalStorage
is unavailable.

Preserve existing functionality, multilingual support,
responsive design, privacy requirements and mandatory
testing markers.

Provide corrected source code and verification steps
without introducing unnecessary dependencies.

## Complete response

The following is a reconstructed record of the
debugging response and its substantive code changes.
It is not a verbatim transcript.

### 1. Source Code Review

The supplied source files were inspected to identify
the causes of the previously reported defects.

Two confirmed defects and one potential defensive
programming issue were identified.

| ID | Finding | Severity |
|---|---|---|
| D-02 | Four accessibility labels remain English-only | Medium |
| D-03 | Mobile menu localization depends on LocalStorage | Medium |
| D-04 | Translation attribute instructions are accessed before validation | Low |

## Output used

The following AI-generated corrections were used:

1. Localized accessibility attributes.
2. Additional Kazakh, Russian and English
   accessibility translation keys.
3. Independent runtime language state.
4. Mobile menu localization independent of
   LocalStorage.
5. Defensive translation attribute validation.

## Problems found

### D-02 — Accessibility Localization

Four accessibility labels were written only
in English:

- Main navigation.
- Language selection.
- Technical skills.
- Personal interests.

These labels must change according to the selected
website language.

Recommended index.html changes:

    <nav class="site-nav"
      aria-label="Main navigation"
      data-i18n-attr="aria-label:aria.mainNavigation">

    <div class="lang-switch"
      role="group"
      aria-label="Language selection"
      data-i18n-attr="aria-label:aria.languageSelection">

    <ul class="skill-list"
      aria-label="Technical skills"
      data-i18n-attr="aria-label:aria.technicalSkills">

    <ul class="hobby-list"
      aria-label="Personal interests"
      data-i18n-attr="aria-label:aria.personalInterests">

Add the following translation objects to the
corresponding language dictionaries.

English:

    aria: {
      mainNavigation: "Main navigation",
      languageSelection: "Language selection",
      technicalSkills: "Technical skills",
      personalInterests: "Personal interests"
    },

Russian:

    aria: {
      mainNavigation: "Основная навигация",
      languageSelection: "Выбор языка",
      technicalSkills: "Технические навыки",
      personalInterests: "Личные интересы"
    },

Kazakh:

    aria: {
      mainNavigation: "Негізгі навигация",
      languageSelection: "Тіл таңдау",
      technicalSkills: "Техникалық дағдылар",
      personalInterests: "Жеке қызығушылықтар"
    },

The existing translation mechanism can now update
the accessibility labels dynamically.

### D-03 — LocalStorage Failure

The original mobile menu implementation used:

    var dict = TRANSLATIONS[
      resolveLang(readStoredLang() || DEFAULT_LANG)
    ];

This creates a reliability problem.

If LocalStorage is unavailable, the selected
language may not be retrieved correctly.

The mobile menu can therefore display English
labels even when Kazakh or Russian is selected.

Introduce an independent runtime language variable:

    var activeLang = DEFAULT_LANG;

Update the setLang() function:

    function setLang(lang, options) {
      var resolved = resolveLang(lang);

      activeLang = resolved;

      applyTranslations(resolved);

      if (!options || options.persist !== false) {
        storeLang(resolved);
      }
    }

During initialization, replace separate translation
and storage operations with:

    setLang(initial);

Update mobile menu localization to use:

    var dict = TRANSLATIONS[activeLang];

The runtime language state is now independent
of browser storage availability.

LocalStorage remains responsible only for saving
the visitor's language preference.

### D-04 — Translation Attribute Validation

The original translation attribute parser could
access instruction[1] before confirming that the
instruction contained two valid components.

Add the following validation before processing
the translation attribute:

    if (
      instruction.length !== 2 ||
      !instruction[0] ||
      !instruction[1]
    ) {
      continue;
    }

Only valid instructions should be processed.

This prevents incomplete translation attribute
instructions from interrupting the translation
process.

### 5. Architecture Preservation

The proposed debugging changes preserve:

- Static HTML, CSS and JavaScript architecture.
- Existing visual design.
- Kazakh, Russian and English translations.
- Language preference persistence.
- Responsive desktop and mobile layouts.
- Keyboard navigation.
- Mandatory data-testid markers.
- Mandatory data-section markers.
- Existing privacy restrictions.

No additional dependencies, backend services,
authentication mechanisms or databases are required.

### 6. Verification Instructions

#### Accessibility Verification

Open the browser developer console and execute:

    Array.from(
      document.querySelectorAll("[aria-label]")
    ).map(el => el.getAttribute("aria-label"));

Switch between Kazakh, Russian and English.

Expected result:

All four accessibility labels must correspond
to the currently selected language.

#### LocalStorage Failure Verification

Simulate browser storage read and write failures:

    Storage.prototype.getItem = function () {
      throw new Error("Storage unavailable");
    };

    Storage.prototype.setItem = function () {
      throw new Error("Storage unavailable");
    };

Switch between all three languages.

Open and close the mobile menu.

Expected results:

- Language switching remains functional.
- The website does not freeze.
- The mobile menu uses the active language.
- Storage errors do not interrupt functionality.

Reload the page to restore normal storage methods.

#### JavaScript Syntax Verification

From the Bolt project root, execute:

    node --check app.js
    node --check translations.js

#### Production Build Verification

Execute:

    npm run build

Expected result:

The production build completes without errors.

### 7. Final Debugging Recommendation

Accept the accessibility localization and runtime
language state corrections.

Apply defensive validation to improve reliability.

The changes are small, justified and consistent
with the project requirements.

Manual regression testing is required before
recording the defects as resolved.

### 8. Subsequent Human Verification

The student applied the proposed corrections and
reported successful manual regression checks.

| Verification | Observed result |
|---|---|
| Accessibility localization | PASS |
| Language switching | PASS |
| Mobile menu localization | PASS |
| LocalStorage failure handling | PASS |

D-02 and D-03 were resolved.

The specific malformed-input edge case associated
with D-04 was not separately tested.

The next development stage focused on removing
duplicated mobile menu localization logic.

## Changes made

### index.html

Added localized aria-label instructions using
data-i18n-attr attributes.

### translations.js

Added the following translation keys to all
three language dictionaries:

- aria.mainNavigation
- aria.languageSelection
- aria.technicalSkills
- aria.personalInterests

### app.js

Introduced:

    var activeLang = DEFAULT_LANG;

The setLang() function now updates activeLang
before applying translations.

Mobile menu localization uses:

    var dict = TRANSLATIONS[activeLang];

instead of retrieving the current language
directly from LocalStorage.

Translation attribute instructions are validated
before their dictionary paths are accessed.

No new dependencies were introduced.

The existing visual design and static architecture
were preserved.

## Verification sources

- src/index.html
- src/translations.js
- src/app.js
- docs/04_testing.md
- docs/tests.csv
- T-15: Storage failure handling
- T-31: Accessibility localization

## Verification results

| Verification | Result |
|---|---|
| Kazakh accessibility labels | PASS |
| Russian accessibility labels | PASS |
| English accessibility labels | PASS |
| Runtime language switching | PASS |
| Mobile menu localization | PASS |
| LocalStorage failure handling | PASS |
| D-02 | Resolved |
| D-03 | Resolved |
| D-04 | Defensive correction added; edge case not separately tested |

The student reported that the debugging
regression checks were successful.

The confirmed accessibility and LocalStorage
defects were resolved.

The subsequent refactoring stage is documented
in exchange-05.md.