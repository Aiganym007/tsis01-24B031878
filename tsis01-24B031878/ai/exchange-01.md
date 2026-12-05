---
id: 1
date: 06.12.26
tool: ChatGPT
model: GPT6
stage: planning
---
## Prompt summary
Requirements analysis and Agile development planning for a multilingual personal portfolio website.

## Exact prompt
Help me define the requirements baseline and Agile development plan for a multilingual personal portfolio website for a KBTU student. Suggest functional and non-functional requirements, user stories, Given/When/Then acceptance criteria, project constraints, risks, and two development iterations. The website must support Kazakh, Russian, and English, work on desktop and mobile devices, and be deployed on InfinityFree hosting. Consider privacy, security, accessibility, and maintainability. Do not generate implementation code yet.

## Complete response
# **Requirements Baseline and Agile Development Plan**

## **1. Project Overview**

The project is a multilingual personal portfolio website for a KBTU student. Its purpose is to present the student's educational background, technical skills, academic projects, interests, achievements, and future career plans.

The target audience includes university instructors, fellow students, potential employers, recruiters, and other interested visitors.

## **2. Project Scope**

The website will include eight main sections:

- Personal introduction
- Education
- Completed subjects
- Activities, interests, and achievements
- Academic projects
- Future plans
- Professional contact information
- Privacy statement

The proposed solution is a static, responsive website using HTML, CSS, and JavaScript, with complete Kazakh, Russian, and English language support.

## **3. Functional Requirements**

| ID    | Requirement                                                       | Priority |
| ----- | ----------------------------------------------------------------- | -------- |
| FR-01 | Allow visitors to switch between Kazakh, Russian, and English.    | High     |
| FR-02 | Display a truthful personal introduction.                         | High     |
| FR-03 | Present university education, major, and previous school.         | High     |
| FR-04 | Display completed subjects and learning outcomes.                 | High     |
| FR-05 | Present interests, achievements, and extracurricular activities.  | High     |
| FR-06 | Display academic projects and technical skills.                   | High     |
| FR-07 | Present future study and career plans.                            | High     |
| FR-08 | Provide professional contact information and a privacy statement. | High     |
| FR-09 | Provide convenient navigation between content sections.           | High     |
| FR-10 | Remember the selected language when browser storage is available. | Medium   |

## **4. Non-functional Requirements**

| ID     | Category        | Requirement                                                                                           |
| ------ | --------------- | ----------------------------------------------------------------------------------------------------- |
| NFR-01 | Responsiveness  | Support desktop and mobile layouts without horizontal scrolling at 375 px width.                      |
| NFR-02 | Usability       | Provide clear, consistent, and understandable navigation.                                             |
| NFR-03 | Accessibility   | Support keyboard navigation, visible focus indicators, readable contrast, and image alternative text. |
| NFR-04 | Privacy         | Avoid publishing unnecessary sensitive personal information.                                          |
| NFR-05 | Security        | Use HTTPS and prevent exposure of credentials, tokens, and secrets.                                   |
| NFR-06 | Performance     | Optimize assets and avoid unnecessary runtime dependencies.                                           |
| NFR-07 | Maintainability | Separate HTML structure, CSS styling, JavaScript logic, and translation data.                         |
| NFR-08 | Reliability     | Maintain essential functionality when browser storage is unavailable.                                 |

## **5. User Stories**

| ID    | Parent | User Story                                                                                                   |
| ----- | ------ | ------------------------------------------------------------------------------------------------------------ |
| US-01 | FR-01  | As a visitor, I want to select my preferred language so that I can understand the website.                   |
| US-02 | FR-02  | As a visitor, I want to read a personal introduction so that I can understand the student's background.      |
| US-03 | FR-03  | As an instructor, I want to explore the student's education so that I can understand their academic journey. |
| US-04 | FR-04  | As a recruiter, I want to view completed subjects so that I can understand the student's knowledge.          |
| US-05 | FR-05  | As a visitor, I want to explore interests and activities so that I can learn more about the student.         |
| US-06 | FR-06  | As a recruiter, I want to view academic projects so that I can evaluate practical skills.                    |
| US-07 | FR-07  | As a visitor, I want to understand the student's future goals.                                               |
| US-08 | FR-08  | As a visitor, I want safe contact options and clear privacy information.                                     |
| US-09 | FR-09  | As a mobile visitor, I want convenient and accessible navigation between sections.                           |
| US-10 | FR-10  | As a returning visitor, I want my preferred language to be remembered.                                       |

## **6. Acceptance Criteria**

| ID    | Parent | Given / When / Then                                                                                               |
| ----- | ------ | ----------------------------------------------------------------------------------------------------------------- |
| AC-01 | US-01  | Given the website is open, when KK is selected, then all essential content and metadata are displayed in Kazakh.  |
| AC-02 | US-01  | Given the website is open, when RU is selected, then all essential content and metadata are displayed in Russian. |
| AC-03 | US-01  | Given the website is open, when EN is selected, then all essential content and metadata are displayed in English. |
| AC-04 | US-02  | Given the introduction section, when viewed, then truthful personal information is displayed.                     |
| AC-05 | US-03  | Given the education section, when viewed, then KBTU, major, and previous school are displayed.                    |
| AC-06 | US-04  | Given the subjects section, when viewed, then accurate subject descriptions are displayed.                        |
| AC-07 | US-05  | Given the activities section, when viewed, then verified interests and activities are displayed.                  |
| AC-08 | US-06  | Given the projects section, when viewed, then accurate project descriptions are displayed.                        |
| AC-09 | US-07  | Given the plans section, when viewed, then future study and career goals are displayed.                           |
| AC-10 | US-08  | Given a professional contact link, when selected, then the correct destination opens.                             |
| AC-11 | US-08  | Given the privacy section, when viewed, then the website's data-handling practices are explained.                 |
| AC-12 | US-09  | Given the navigation menu, when a section link is selected, then the correct section is reached.                  |
| AC-13 | US-09  | Given a 375 px viewport, when the website is opened, then no horizontal overflow occurs.                          |
| AC-14 | US-10  | Given a selected language, when the page is reloaded with storage available, then the preference is restored.     |
| AC-15 | US-10  | Given unavailable browser storage, when the language changes, then the website remains functional.                |
| AC-16 | US-09  | Given keyboard-only interaction, when Tab and Enter are used, then navigation and language controls are operable. |
| AC-17 | US-06  | Given a published project link, when opened, then it leads to the intended public resource.                       |
| AC-18 | US-01  | Given a language selection, when it changes, then the HTML language attribute matches `kk`, `ru`, or `en`.        |

## **7. Project Constraints**

- The website must support Kazakh, Russian, and English.
- The website must function on desktop and mobile devices.
- Deployment must use free InfinityFree hosting and a free subdomain.
- Public resources must use HTTPS.
- Source code and documentation must be maintained in a public GitHub repository.
- AI-generated content and code must be reviewed by the student.
- Personal information and third-party assets must be published responsibly.
- Development must follow the required submission structure and preserve meaningful Git commits.

## **8. Risk Assessment**

| ID   | Risk                                        | Impact | Mitigation                                                |
| ---- | ------------------------------------------- | ------ | --------------------------------------------------------- |
| R-01 | Incomplete or inaccurate translations       | High   | Manually review all three language versions.              |
| R-02 | Exposure of sensitive information           | High   | Classify personal content before publication.             |
| R-03 | Incorrect AI-generated claims               | High   | Verify educational and project information.               |
| R-04 | Accessibility or responsive layout problems | High   | Perform keyboard, desktop, and mobile testing.            |
| R-05 | Broken links or missing assets              | Medium | Verify local and deployed website resources.              |
| R-06 | Hosting or HTTPS configuration problems     | High   | Configure hosting early and verify the public URL.        |
| R-07 | Unnecessary code complexity                 | Medium | Use a lightweight architecture and review generated code. |
| R-08 | Copyright infringement                      | High   | Use original or appropriately licensed assets.            |

## **9. Prioritized Backlog and Agile Iterations**

| Backlog ID | Work Item                                                  | Priority | Iteration |
| ---------- | ---------------------------------------------------------- | -------- | --------- |
| B-01       | Define requirements and acceptance criteria.               | High     | 1         |
| B-02       | Prepare multilingual content and privacy assessment.       | High     | 1         |
| B-03       | Create sitemap, wireframes, and UML diagrams.              | High     | 1         |
| B-04       | Generate the initial website using an AI coding assistant. | High     | 1         |
| B-05       | Implement three-language functionality.                    | High     | 1         |
| B-06       | Improve responsiveness and accessibility.                  | High     | 2         |
| B-07       | Execute tests and correct confirmed defects.               | High     | 2         |
| B-08       | Conduct security and agentic code reviews.                 | High     | 2         |
| B-09       | Implement language preference persistence.                 | Medium   | 2         |
| B-10       | Deploy the website and prepare final documentation.        | High     | 2         |

### **Iteration 1 — Planning, Design, and Initial Prototype**

The first iteration focuses on establishing the requirements baseline, preparing personal content, evaluating privacy risks, designing the architecture, and generating the initial multilingual website.

**Expected deliverable:** A functional initial prototype with documented requirements, design models, and essential content in three languages.

### **Iteration 2 — Quality Improvement and Deployment**

The second iteration focuses on translation verification, accessibility, responsive layouts, requirements traceability, testing, AI-assisted code review, defect correction, and deployment to InfinityFree.

**Expected deliverable:** A tested multilingual website accessible through HTTPS, supported by complete engineering documentation and launch evidence.

Actual teacher feedback and resulting changes should be recorded after each supervision checkpoint.

## **10. Proposed Exclusions and Design Decisions**

Authentication, databases, payment processing, administrative dashboards, and visitor personal data collection are proposed exclusions because they are unnecessary for the core portfolio functionality.

A static single-page architecture and separate translation dictionary are recommended to reduce deployment complexity and improve maintainability. LocalStorage should be used only for language preference persistence.

These are proposed design decisions rather than mandatory technologies. They should be reviewed and approved by the student before implementation.

## **11. Conclusion**

The proposed requirements baseline establishes a clear, traceable foundation for developing a multilingual personal portfolio website. Stable requirement identifiers, measurable acceptance criteria, prioritized backlog items, and two development iterations support systematic implementation and testing.

Before implementation begins, the student should confirm the personal content, validate the requirements against the official assignment instructions, and review the proposed architecture. All test results, AI exchanges, supervision feedback, and deployment evidence must reflect actual completed work. No implementation code has been generated at this planning stage.

## Output used
The proposed functional and non-functional requirements, user stories, acceptance criteria, project constraints, risk assessment, and two-iteration Agile plan were used as a basis for the project requirements. 

## Problems found
The AI-generated requirements required further review to ensure alignment with the official TSIS instructions and the specific needs of the personal portfolio.

## Changes made
The requirements were adapted to the project scope. Stable requirement identifiers were assigned, and unnecessary features such as authentication and database integration were excluded.

## Verification sources
- Lesson 14 - Software Engineering - TSIS 01.pdf
- TSIS #01 Submission Guide.pdf
- docs/01_requirements.md
- docs/requirements.csv
