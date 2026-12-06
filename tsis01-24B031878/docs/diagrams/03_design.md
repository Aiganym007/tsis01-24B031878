
# Software design and UML

## Sitemap

The website follows a single-page navigation structure with
eight main content sections and a language selector supporting
Kazakh, Russian, and English.

![Website sitemap](diagrams/sitemap.png)

Editable source: [Sitemap](diagrams/sitemap.mmd)

## Wireframes

The desktop and mobile wireframes define the initial layout
and organization of website content before implementation.

### Desktop wireframe

![Desktop wireframe](diagrams/wireframe-desktop.png)

### Mobile wireframe  

![Mobile wireframe](diagrams/wireframe-mobile.png)

## UML Sequence Diagram

The sequence diagram describes the interaction between the
visitor, website interface, language manager, translation
dictionary, and browser storage during language switching.

The website remains functional when browser storage is
unavailable.

![Language switching sequence diagram](diagrams/sequence-language.png)

Editable source: [Sequence diagram](diagrams/sequence-language.mmd)

## UML Component Diagram

The component diagram presents the proposed client-side
architecture and dependencies between HTML, CSS, JavaScript,
translation data, local assets, browser storage, and hosting.

![Component diagram](diagrams/component.png)

Editable source: [Component diagram](diagrams/component.mmd)

## Design decisions and trade-offs

### DD-01: Static client-side architecture

HTML, CSS, and JavaScript were selected to reduce deployment
complexity and unnecessary dependencies.

Trade-off: Advanced server-side functionality is outside
the project scope.

### DD-02: Single-page navigation

A single-page structure simplifies navigation and provides
convenient access to all portfolio sections.

Trade-off: The page may become longer as content increases.

### DD-03: Separate translation dictionary

Translation data is separated from application logic to
improve maintainability and multilingual consistency.

Trade-off: All translation keys must be maintained and
verified across three languages.

### DD-04: LocalStorage for language preference

Browser storage is used only to remember the selected
language without collecting personal visitor information.

Trade-off: Language preferences cannot be restored when
browser storage is unavailable.
