
# Requirements baseline

## Target audience

The target audience includes university instructors, fellow students, potential employers, recruiters, and visitors interested in the student's educational background, technical skills, academic projects, and professional goals.

## User goals

Visitors should be able to learn about the student's background, explore educational achievements and projects, understand future career plans, and access safe professional contact information.

The website should provide an equally usable experience in Kazakh, Russian, and English.

## Scope

The project is a responsive multilingual personal portfolio website. It includes an introduction, education, completed subjects, activities, projects, future plans, professional contact information, and a privacy statement.

The website will be developed using HTML, CSS, and JavaScript and deployed using InfinityFree hosting.

## Constraints

- The website must support Kazakh, Russian, and English.
- The website must work on desktop and mobile devices.
- Development must use a documented AI-assisted workflow.
- The project must use free hosting and a free subdomain.
- All public resources must use HTTPS.
- The repository must remain public.
- Private information and credentials must not be published.
- The project must follow the official TSIS submission structure.

## Risks

| ID | Risk | Impact | Mitigation |
|---|---|---|---|
| R-01 | Incomplete translations | High | Manually review all three languages. |
| R-02 | Exposure of personal information | High | Classify content before publication. |
| R-03 | Incorrect AI-generated claims | High | Verify educational and project information. |
| R-04 | Accessibility and responsive layout problems | High | Perform keyboard and mobile testing. |
| R-05 | Broken links or missing assets | Medium | Verify local and deployed resources. |
| R-06 | Hosting or HTTPS configuration problems | High | Configure hosting early and verify the public URL. |
| R-07 | Unnecessary code complexity | Medium | Use a lightweight architecture and review generated code. |
| R-08 | Copyright infringement | High | Use original or appropriately licensed assets. |

## Exclusions

Authentication, databases, payment processing, administrative dashboards, and collection of visitor personal information are outside the project scope.

## Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Visitors can switch between Kazakh, Russian and English. | High |
| FR-02 | Visitors can view the personal introduction. | High |
| FR-03 | Visitors can explore university and school education. | High |
| FR-04 | Visitors can view completed subjects and learning outcomes. | High |
| FR-05 | Visitors can explore hobbies, achievements and activities. | High |
| FR-06 | Visitors can view academic projects and skills. | High |
| FR-07 | Visitors can read future study and career plans. | High |
| FR-08 | Visitors can access professional contact information and the privacy statement. | High |
| FR-09 | Visitors can navigate directly to each main content section. | High |
| FR-10 | The website remembers the selected language when browser storage is available. | Medium |

## Non-functional requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | No horizontal scrolling at 375 px width. |
| NFR-02 | Usability | Consistent and understandable navigation. |
| NFR-03 | Accessibility | Keyboard navigation, visible focus, alternative text and readable contrast. |
| NFR-04 | Privacy | No unnecessary sensitive personal information is published. |
| NFR-05 | Security | Public pages and assets use HTTPS and contain no exposed secrets. |
| NFR-06 | Performance | Optimized assets and no unnecessary runtime dependencies. |
| NFR-07 | Maintainability | Separate structure, styles, logic and translation data. |
| NFR-08 | Reliability | The site handles unavailable browser storage gracefully. |

## User stories

| ID | Parent | User story |
|---|---|---|
| US-01 | FR-01 | As a visitor, I want to select my preferred language so that I can understand the website. |
| US-02 | FR-02 | As a visitor, I want to read a short introduction so that I can understand the student's background. |
| US-03 | FR-03 | As an instructor, I want to view the student's education so that I can understand their academic journey. |
| US-04 | FR-04 | As a recruiter, I want to explore completed subjects so that I can understand the student's knowledge. |
| US-05 | FR-05 | As a visitor, I want to explore activities and interests so that I can learn more about the student. |
| US-06 | FR-06 | As a recruiter, I want to view projects so that I can evaluate practical skills. |
| US-07 | FR-07 | As a visitor, I want to understand the student's future goals. |
| US-08 | FR-08 | As a visitor, I want safe contact options and clear privacy information. |
| US-09 | FR-09 | As a mobile visitor, I want convenient navigation between sections. |
| US-10 | FR-10 | As a returning visitor, I want my preferred language to be remembered. |

## Acceptance criteria

| ID | Parent | Acceptance criterion |
|---|---|---|
| AC-01 | US-01 | Given the website is open, when KK is selected, then all essential content and metadata are displayed in Kazakh. |
| AC-02 | US-01 | Given the website is open, when RU is selected, then all essential content and metadata are displayed in Russian. |
| AC-03 | US-01 | Given the website is open, when EN is selected, then all essential content and metadata are displayed in English. |
| AC-04 | US-02 | Given the home section is open, when the visitor reads it, then a truthful personal introduction is displayed. |
| AC-05 | US-03 | Given the education section, when viewed, then KBTU, major and previous school are displayed. |
| AC-06 | US-04 | Given the subjects section, when viewed, then accurate subject descriptions are displayed. |
| AC-07 | US-05 | Given the activities section, when viewed, then verified interests and activities are displayed. |
| AC-08 | US-06 | Given the projects section, when viewed, then real project descriptions are displayed. |
| AC-09 | US-07 | Given the plans section, when viewed, then future goals are displayed. |
| AC-10 | US-08 | Given the contact section, when a professional link is selected, then the correct destination opens. |
| AC-11 | US-08 | Given the privacy section, when viewed, then the website's data-handling practices are explained. |
| AC-12 | US-09 | Given the navigation menu, when a section link is selected, then the correct section is reached. |
| AC-13 | US-09 | Given a 375 px viewport, when the site is opened, then no horizontal overflow occurs. |
| AC-14 | US-10 | Given a selected language, when the page is reloaded with storage available, then the preference is restored. |
| AC-15 | US-10 | Given unavailable browser storage, when the language changes, then the website continues to function. |
| AC-16 | US-09 | Given keyboard-only interaction, when Tab and Enter are used, then navigation and language controls are operable. |
| AC-17 | US-06 | Given a published project link, when opened, then it leads to the intended public resource. |
| AC-18 | US-01 | Given a language selection, when it changes, then the HTML language attribute matches kk, ru or en. |

## Backlog and iterations

### Prioritized backlog

| ID | Iteration | Work item | Priority |
|---|---|---|---|
| B-01 | 1 | Requirements and privacy review | High |
| B-02 | 1 | Sitemap, wireframes and UML | High |
| B-03 | 1 | Website structure and content | High |
| B-04 | 1 | Three-language functionality | High |
| B-05 | 2 | Mobile responsiveness | High |
| B-06 | 2 | Accessibility and security | High |
| B-07 | 2 | Testing and defect corrections | High |
| B-08 | 2 | Agentic code review | High |
| B-09 | 2 | Language preference persistence | Medium |
| B-10 | 2 | Deployment and final evidence | High |

### Iteration 1 - Planning, design and initial prototype

Iteration 1 focuses on requirements, content preparation, privacy review, software design, and the initial multilingual prototype.

Expected deliverable: A functional initial prototype with documented requirements, design models, and essential content in three languages.

### Iteration 2 - Quality improvement and deployment

Iteration 2 focuses on translation verification, accessibility, responsive design, testing, AI-assisted code review, quality improvements, deployment, and final submission.

Expected deliverable: A tested multilingual website accessible through HTTPS, supported by complete engineering documentation and launch evidence.

## Requirements traceability

The functional requirements, non-functional requirements, user stories, and acceptance criteria are maintained in requirements.csv.

Acceptance criteria will be linked to executed test cases in tests.csv.

Changes resulting from actual teacher supervision checkpoints will be recorded in 08_checkpoints.md.
