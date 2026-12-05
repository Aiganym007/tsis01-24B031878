# Requirements baseline

## Target audience

The target audience includes university instructors, fellow students, potential employers, recruiters, and visitors interested in the student's educational background, technical skills, academic projects, and professional goals.

## User goals

Visitors should be able to learn about the student's background, explore educational achievements and projects, understand future career plans, and access safe professional contact information. The website should provide an equally usable experience in Kazakh, Russian, and English.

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

Potential risks include incomplete translations, AI-generated inaccuracies, accessibility problems, broken links, exposure of personal information, hosting limitations, and inconsistent documentation.

These risks will be addressed through human review, requirements traceability, testing, privacy checks, and incremental development.

## Exclusions

Authentication, databases, payment processing, administrative dashboards, and collection of visitor personal information are outside the project scope.

## Backlog and iterations

Iteration 1 focuses on requirements, content preparation, privacy review, software design, and the initial multilingual prototype.

Iteration 2 focuses on translation verification, accessibility, responsive design, testing, AI-assisted code review, quality improvements, deployment, and final submission.

The prioritized backlog is maintained in requirements.csv. Changes resulting from actual supervision checkpoints are recorded in 08_checkpoints.md.

Step 1.2 — Functional Requirements
ID	Requirement	Priority
FR-01	Visitors can switch between Kazakh, Russian and English.	High
FR-02	Visitors can view the personal introduction.	High
FR-03	Visitors can explore university and school education.	High
FR-04	Visitors can view completed subjects and learning outcomes.	High
FR-05	Visitors can explore hobbies, achievements and activities.	High
FR-06	Visitors can view academic projects and skills.	High
FR-07	Visitors can read future study and career plans.	High
FR-08	Visitors can access professional contact information and the privacy statement.	High
FR-09	Visitors can navigate directly to each main content section.	High
FR-10	The website remembers the selected language when browser storage is available.	Medium

Step 1.3 — Non-functional Requirements
ID	Requirement
NFR-01	Responsiveness: no horizontal scrolling at 375 px width.
NFR-02	Usability: consistent and understandable navigation.
NFR-03	Accessibility: keyboard navigation, visible focus, alternative text and readable contrast.
NFR-04	Privacy: no unnecessary sensitive personal information is published.
NFR-05	Security: public pages and assets use HTTPS and contain no exposed secrets.
NFR-06	Performance: optimized assets and no unnecessary runtime dependencies.
NFR-07	Maintainability: separate structure, styles, logic and translation data.
NFR-08	Reliability: the site handles unavailable browser storage gracefully.

Step 1.4 — User Stories
ID	Parent	User story
US-01	FR-01	As a visitor, I want to select my preferred language so that I can understand the website.
US-02	FR-02	As a visitor, I want to read a short introduction so that I can understand the student's background.
US-03	FR-03	As an instructor, I want to view the student's education so that I can understand their academic journey.
US-04	FR-04	As a recruiter, I want to explore completed subjects so that I can understand the student's knowledge.
US-05	FR-05	As a visitor, I want to explore activities and interests so that I can learn more about the student.
US-06	FR-06	As a recruiter, I want to view projects so that I can evaluate practical skills.
US-07	FR-07	As a visitor, I want to understand the student's future goals.
US-08	FR-08	As a visitor, I want safe contact options and clear privacy information.
US-09	FR-09	As a mobile visitor, I want convenient navigation between sections.
US-10	FR-10	As a returning visitor, I want my preferred language to be remembered.

Step 1.5 — Acceptance Criteria
ID	Parent	Acceptance criterion
AC-01	US-01	Given the website is open, when KK is selected, then all essential content and metadata are displayed in Kazakh.
AC-02	US-01	Given the website is open, when RU is selected, then all essential content and metadata are displayed in Russian.
AC-03	US-01	Given the website is open, when EN is selected, then all essential content and metadata are displayed in English.
AC-04	US-02	Given the home section is open, when the visitor reads it, then a truthful personal introduction is displayed.
AC-05	US-03	Given the education section, when viewed, then KBTU, major and previous school are displayed.
AC-06	US-04	Given the subjects section, when viewed, then accurate subject descriptions are displayed.
AC-07	US-05	Given the activities section, when viewed, then verified interests and activities are displayed.
AC-08	US-06	Given the projects section, when viewed, then real project descriptions are displayed.
AC-09	US-07	Given the plans section, when viewed, then future goals are displayed.
AC-10	US-08	Given the contact section, when a professional link is selected, then the correct destination opens.
AC-11	US-08	Given the privacy section, when viewed, then the website's data-handling practices are explained.
AC-12	US-09	Given the navigation menu, when a section link is selected, then the correct section is reached.
AC-13	US-09	Given a 375 px viewport, when the site is opened, then no horizontal overflow occurs.
AC-14	US-10	Given a selected language, when the page is reloaded with storage available, then the preference is restored.
AC-15	US-10	Given unavailable browser storage, when the language changes, then the website continues to function.
AC-16	US-09	Given keyboard-only interaction, when Tab and Enter are used, then navigation and language controls are operable.
AC-17	US-06	Given a published project link, when opened, then it leads to the intended public resource.
AC-18	US-01	Given a language selection, when it changes, then the HTML language attribute matches kk, ru or en.

Step 1.7 — Agile backlog
Iteration	Work items	Priority
1	Requirements and privacy review	High
1	Sitemap, wireframes and UML	High
1	Website structure and content	High
1	Three-language functionality	High
2	Mobile responsiveness	High
2	Accessibility and security	High
2	Testing and defect corrections	High
2	Agentic code review	High
2	Language preference persistence	Medium
2	Deployment and final evidence	High