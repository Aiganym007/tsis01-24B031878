# Deployment and Launch

## 1. Project Information

- Project: Multilingual Personal Portfolio Website
- Student: Aiganym Marat
- Student ID: 24B031878
- Hosting provider: InfinityFree
- Hosting plan: Free Hosting
- Public URL: https://aiganym-marat.ct.ws
- Launch date: December 6, 2026
- Release version: v1.0 (planned final tag)
- Supported languages: Kazakh, Russian and English

## 2. Deployment Environment

The website uses a static architecture based on
HTML, CSS and vanilla JavaScript.

No backend server, database, authentication system
or external API is required.

InfinityFree was selected because it provides free
web hosting and HTTPS support suitable for a
personal academic portfolio.

## 3. Deployment Procedure

1. Created an InfinityFree account.
2. Created a free hosting account and subdomain.
3. Prepared the final static website files.
4. Opened the InfinityFree File Manager.
5. Uploaded the website files to the htdocs directory.
6. Opened the public website using its HTTPS URL.
7. Confirmed that the website was accessible
   through a web browser.

## 4. Deployment File Structure

    htdocs/
    ├── index.html
    ├── styles.css
    ├── app.js
    ├── translations.js
    └── assets/
        ├── profile.jpeg
        └── favicon.svg

The original static source files were selected
for deployment instead of the generated Vite
distribution.

Development dependencies, Git metadata, private
credentials and project documentation are not
required in the public hosting directory.

## 5. Deployment Issues and Solutions

| ID | Issue | Solution | Status |
|---|---|---|---|
| DEP-01 | Upload outside the htdocs directory was rejected | Opened htdocs and uploaded the files again | Resolved |
| DEP-02 | DNS propagation warning appeared | Opened the public HTTPS URL directly and confirmed website accessibility | Resolved |

## 6. HTTPS Verification

Public website:

https://aiganym-marat.ct.ws

The student confirmed that the website was
accessible through its HTTPS address.

Detailed certificate and browser security
verification is included in the hosted testing
checklist.

## 7. Hosted Testing

| ID | Test | Result |
|---|---|---|
| H-01 | Public HTTPS URL accessibility | PASS |
| H-02 | Kazakh language | PASS |
| H-03 | Russian language | PASS |
| H-04 | English language | PASS |
| H-05 | Language persistence | PASS |
| H-06 | Internal navigation | PASS |
| H-07 | Image loading | PASS |
| H-08 | External professional links | PASS |
| H-09 | Mobile layout at 375px | PASS |
| H-10 | Mobile menu functionality | PASS |
| H-11 | Browser console and asset loading | PASS |
| H-12 | HTTPS security verification | PASS |
Total tests: 12
Passed: 12
Failed: 0

All hosted testing scenarios were reported as
successful by the student on December 6, 2026.

## 8. Security and Privacy

The website does not require visitor registration
or authentication.

No personal information collection forms are used.

LocalStorage is used only to remember the selected
website language.

Hosting credentials must not be included in the
public repository or submission evidence.

## 9. Deployment Evidence

### Hosting File Structure

![Hosting files](evidence/hosting-files.png)

### Public HTTPS Website

![HTTPS deployment](evidence/deployment-https.png)

### English Version

![English version](evidence/hosted-en.png)

### Russian Version

![Russian version](evidence/hosted-ru.png)

### Kazakh Version

![Kazakh version](evidence/hosted-kk.png)

### Mobile Version

![Mobile version](evidence/hosted-mobile.png)

## 10. Hosting Limitations

- Free hosting service limitations apply.
- DNS propagation may temporarily affect access.
- Hosting availability depends on the provider.
- No server-side functionality is implemented.

## 11. Release Information

- Release tag: v1.0 
- Final commit SHA: To be recorded after final commit
- Public URL: https://aiganym-marat.ct.ws
- Test credentials: Not required

## 12. Conclusion

The Multilingual Personal Portfolio Website was
successfully deployed to InfinityFree.

All 12 hosted testing scenarios passed according
to the student's manual verification.

The website is accessible through HTTPS and supports
Kazakh, Russian and English on desktop and mobile.

The deployment stage is complete. Final submission
requires recording the GitHub release tag and commit
identifier.