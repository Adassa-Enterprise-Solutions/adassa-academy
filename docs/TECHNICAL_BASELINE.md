# ADASSA Academy — Technical Baseline

**Document status:** Sprint 0 technical baseline  
**Baseline date:** 11 December 2026  
**Project:** ADASSA Academy Website  
**Repository:** `Adassa-Enterprise-Solutions/adassa-academy`  
**Production website:** https://academy.adassa.com.jm/  
**Local repository:** `~/projects/adassa-academy`  
**Baseline branch:** `main`

---

## 1. Purpose

This document records the verified technical state of the ADASSA Academy
website at the close of Sprint 0.

It establishes a reference point for subsequent development, identifies
existing technical debt and risks, and records recommendations that should
guide implementation.

This is a baseline, not a specification of completed functionality.
Features identified as planned or recommended must not be treated as
implemented.

The existing Jekyll website is the foundation for the Academy platform.
Its useful content, layouts, styles, assets and existing functionality
should be retained and progressively improved rather than unnecessarily
replaced.

## 2. Project and repository baseline

### 2.1 Repository

- Hosting platform: GitHub.
- Repository: `Adassa-Enterprise-Solutions/adassa-academy`.
- Primary branch: `main`.
- Remote: `origin`.
- Working tree was clean at the start of Sprint 0 close-out inspection.
- The local branch was aligned with `origin/main` at that inspection.

### 2.2 Website

- Product: ADASSA Academy.
- Production URL: `https://academy.adassa.com.jm/`.
- Website domain configured in Jekyll: `academy.adassa.com.jm`.
- Hosting and deployment: GitHub Pages through GitHub Actions.

### 2.3 Existing project structure

The repository contains the following principal directories:

| Directory | Purpose |
|---|---|
| `_data/` | Structured website data, including courses and classrooms |
| `_draft/` | Unpublished draft articles |
| `_includes/` | Reusable page components |
| `_layouts/` | Jekyll page layouts |
| `_posts/` | Published blog content |
| `assets/css/` | Stylesheets |
| `assets/js/` | JavaScript |
| `assets/media/` | Images, logos and other media |
| `.github/workflows/` | GitHub Actions workflows |
| `nbproject/` | NetBeans project metadata |

Principal root-level files include:

- `index.html`
- `about.html`
- `blog.html`
- `category.html`
- `contact.html`
- `privacy-policy.html`
- `terms-and-conditions.html`
- `404.html`
- `_config.yml`
- `Gemfile`
- `README.md`
- `CNAME`

There was no existing `docs/` directory at the time of the baseline
inspection.

## 3. Technology stack

### 3.1 Current build technology

| Component | Verified baseline |
|---|---|
| Static site generator | Jekyll |
| Jekyll dependency constraint | `~> 3.1` |
| Resolved Jekyll version in local lockfile | 3.10.0 |
| Ruby (local development) | 3.2.3 |
| Bundler (local development) | 4.0.23 |
| Markdown processor | Kramdown |
| Deployment | GitHub Pages |
| CI/CD | GitHub Actions |

The project uses a Gemfile to declare Ruby dependencies.

The local `Gemfile.lock` contains resolved dependency versions, but it is
ignored by `.gitignore` and is not tracked in Git. Consequently, the
repository does not currently preserve that local dependency resolution
for other development environments or CI runs.

### 3.2 Jekyll plugins

The Gemfile and configuration identify the following plugins:

- `jekyll-feed`
- `jekyll-sitemap`
- `jekyll-seo-tag`
- `jekyll-redirect-from`
- `jekyll-paginate-v2`
- `jekyll-admin`
- `jekyll-disqus`

The local lockfile records the following relevant versions:

- Jekyll 3.10.0
- jekyll-feed 0.17.0
- jekyll-sitemap 1.4.0
- jekyll-seo-tag 2.8.0
- jekyll-redirect-from 0.16.0
- jekyll-paginate-v2 3.0.0
- jekyll-admin 0.12.0
- minima 2.5.1

These are local lockfile observations, not a guarantee that CI resolves
identical versions.

### 3.3 Configuration

The `_config.yml` file establishes:

- Site title: Adassa Academy.
- Site author: Desmond Bennett.
- Canonical site URL: `https://academy.adassa.com.jm`.
- Empty base URL.
- Kramdown Markdown processing.
- The Jekyll plugins listed above.

The configuration also contains a `domain_name` value of
`adassa.adassa.com.jm`. This differs from the canonical Academy domain
and is used in the social-sharing include. It should be reviewed and
corrected as a separate configuration task.

## 4. Build and deployment

### 4.1 GitHub Actions

The existing workflow is located at:

`.github/workflows/jekyll.yml`

The workflow:

1. Runs on pushes to `main` and manual workflow dispatch.
2. Uses GitHub Actions with an Ubuntu runner.
3. Configures Ruby through `ruby/setup-ruby`.
4. Uses Ruby 3.1 in CI.
5. Installs dependencies using Bundler caching.
6. Configures GitHub Pages.
7. Builds the Jekyll website.
8. Uploads the Pages artifact.
9. Deploys the artifact to GitHub Pages.

The workflow does not currently establish a separate automated application
test suite.

### 4.2 Local build verification

The following checks were performed during Sprint 0:

| Check | Result |
|---|---|
| `bundle check` | Passed |
| `bundle exec jekyll --version` | Returned `jekyll: version unknown` |
| `bundle exec jekyll build --destination /tmp/adassa-academy-sprint0-build --trace` | Passed |

The successful build generated the website in the temporary directory
outside the repository.

The version command's unexpected output remains an anomaly to investigate.
It did not prevent the verified build from succeeding.

The standalone global `jekyll --version` command also encountered a
dependency conflict involving the globally installed Jekyll environment.
Project verification should therefore use Bundler rather than relying on
the global Jekyll installation.

### 4.3 Build-output observations

The generated site included expected website content and generated files,
but also included development or repository files such as:

- NetBeans project metadata.
- `README.md`.
- `LICENSE`.
- `redirects.json`.

The Jekyll exclusion configuration should be reviewed to ensure that
development-only files are not unintentionally published.

## 5. Existing website implementation

### 5.1 Page architecture

The website uses Jekyll layouts and reusable includes.

The existing implementation includes:

- A homepage using `home-layout`.
- General page and 404 layouts.
- Header and footer includes.
- Shared head and metadata includes.
- Blog and category pages.
- About and contact pages.
- Privacy policy and terms and conditions pages.

These existing structures should be preserved where practical.

### 5.2 Styles and assets

Stylesheets are maintained under `assets/css/`.

Images and other media are maintained under `assets/media/`.

The principal Academy logo is referenced as `AALogo.svg` in the existing
header implementation.

A case-sensitive filename inconsistency was identified in the 404 head
include: it references `AAlogo.svg`, while the existing asset is
`AALogo.svg`. This can cause the favicon reference to fail on
case-sensitive hosting environments.

### 5.3 JavaScript

The principal JavaScript files include:

- `assets/js/main.js`
- `assets/js/login.js`
- `assets/js/lunr.js`

The audited `main.js` file was empty.

The audited `login.js` file imports a `signIn` function from `main.js` and
attaches it to an element with the ID `signIn`. The imported function is
not currently defined in the inspected `main.js`.

The footer loads `main.js` as an ES module.

The existing JavaScript foundation therefore requires inspection and
reorganisation before new application functionality is introduced.

## 6. Existing educational content and integrations

### 6.1 Course catalogue

The `_data/courses.yml` file contains structured course information.

The audited data includes an Alison course titled:

"Artificial Intelligence and Machine Learning in Business"

The course entry includes an external course link with tracking parameters
and an associated image.

This is an initial foundation for an educational resource and affiliate
catalogue, not yet a complete catalogue management system.

### 6.2 Google Classroom

The `_data/classrooms.yml` file contains static Google Classroom links
for existing educational subjects or courses, including:

- JMTS Core
- FM
- Purchase Management
- Standards Compliance

These are external links. The audited implementation does not establish
authenticated Google Classroom API integration.

### 6.3 Classroom page issue

A file named `_data/classrooms.html` contains Jekyll page-like source,
including front matter and Liquid template logic.

Files inside `_data/` are treated as data files rather than normal page
source. The audited generated site did not contain the intended
classrooms page.

The file should be reviewed and relocated to an appropriate page
location when the classroom-page correction is undertaken.

### 6.4 Google identity and authentication

The audited head include loads Google Identity Services and a JWT decoding
library.

It also contains a browser-side credential callback that decodes a
credential and extracts user information.

Browser-side JWT decoding does not verify the token's authenticity.
The inspected implementation is therefore not a sufficient foundation
for secure authentication or authorisation.

No complete, verified authentication implementation was identified in
the audited files.

Google sign-in, access to static Google Classroom links, and
authorisation to use Google Classroom or Google Meet APIs are separate
capabilities and must be designed accordingly.

## 7. Backend and application foundation

At the time of the Sprint 0 audit, the repository did not contain an
identified Firebase application foundation.

In particular, the audit did not identify:

- Firebase project configuration.
- Firebase Authentication configuration.
- Firestore security rules.
- Cloud Functions source.
- Firebase App Check configuration.
- Separate development and production Firebase environments.

These are future implementation requirements, not existing capabilities.

The proposed application foundation should be modular and maintainable.
A modular application architecture is preferred over introducing
unnecessary distributed services.

The public website and future authenticated application functionality
should have clearly defined boundaries.

## 8. Security, privacy and safeguarding observations

### 8.1 Security headers

The audited repository did not establish a complete Content Security
Policy or other comprehensive security-header configuration.

The eventual implementation must account for the actual hosting
architecture and any CDN or proxy configuration. Security headers should
not be assumed to be active merely because they are specified in a
configuration file.

### 8.2 Authentication and authorisation

The current browser-side credential decoding approach must not be used
as proof of identity.

Future authentication must use a supported authentication mechanism
with appropriate server-side or trusted-provider token verification.

Authorisation must be enforced by trusted backend services and database
security rules, not solely by hiding or showing interface elements.

Administrative privileges must not be self-assigned by users.

### 8.3 Minors and guardian involvement

The Academy's intended users include school-age learners.

The platform design must provide for:

- Parent or guardian involvement for minor students.
- Appropriate guardian association and consent.
- Controlled access to learner information.
- Verified teacher onboarding and approval.
- Appropriate communication and safeguarding controls.
- Complaint, reporting and escalation procedures.
- Data minimisation and appropriate retention practices.

The detailed safeguarding policy and applicable legal obligations require
separate review and approval before the platform enables paid tutoring
or other higher-risk interactions.

### 8.4 Existing legal documents

The repository contains:

- `privacy-policy.html`
- `terms-and-conditions.html`

Their existence does not establish that they adequately cover the
planned Academy platform, minors, guardian consent, teacher verification,
user-generated information, payments or marketplace activities.

They should be reviewed and updated before the relevant functionality
is launched.

## 9. Analytics and domain observations

The audited head includes use different Google Analytics measurement IDs:

- `_includes/head.html`: `G-YKV8ZS7B90`
- `_includes/head_404.html`: `G-VFVKEYTVDM`

It has not been established whether this difference is intentional.
The IDs should be checked against the intended analytics property.

The social-sharing include uses the configured `domain_name`, which
currently differs from the canonical Academy domain. This should be
corrected to ensure consistent sharing links.

## 10. Verified findings and technical risks

The following table records the principal findings from Sprint 0.

| ID | Finding | Significance | Recommended action |
|---|---|---|---|
| TB-001 | Local Gemfile.lock is ignored and untracked | Dependency resolution can drift | Establish reproducible dependency management |
| TB-002 | Local Ruby and CI Ruby versions differ | Development and CI environments may behave differently | Align and document supported versions |
| TB-003 | Bundler Jekyll version command returns unknown | Version-reporting anomaly | Investigate without disrupting successful builds |
| TB-004 | main.js is empty | No established application entry point | Design modular JavaScript foundation |
| TB-005 | login.js imports an undefined signIn function | Existing login script is incomplete | Replace with supported authentication flow |
| TB-006 | Browser-side JWT decoding is used in prototype code | Does not establish credential authenticity | Implement trusted authentication |
| TB-007 | Firebase foundation was not identified | No verified backend foundation | Establish development and production environments |
| TB-008 | No complete security-header policy was identified | Security configuration is incomplete | Design and verify security headers |
| TB-009 | classrooms.html is under _data | Intended page is not generated | Relocate and test the page |
| TB-010 | 404 favicon filename casing differs | Asset reference may fail | Correct filename reference |
| TB-011 | Social-sharing domain is inconsistent | Incorrect sharing links may be generated | Correct domain configuration |
| TB-012 | Analytics IDs differ between head includes | Tracking may be split or inconsistent | Confirm intended analytics property |
| TB-013 | Generated output contains development files | Unnecessary files may be published | Review Jekyll exclusions |
| TB-014 | Privacy and terms documents predate planned platform capabilities | Policies may not cover new data and user relationships | Review before relevant features launch |
| TB-015 | No automated application test suite was identified | Regression detection is limited | Introduce appropriate build and application tests |

These findings are based on the files and commands inspected during
Sprint 0. They should be revalidated when the corresponding work items
are implemented.

## 11. Recommended development principles

The following principles should guide subsequent development:

1. Preserve the working public website and its useful content.
2. Make incremental, reviewable changes.
3. Inspect existing files before modifying them.
4. Separate development and production environments.
5. Keep application modules cohesive and independently testable.
6. Enforce security at trusted service and data-access boundaries.
7. Do not expose secrets or privileged configuration in client-side code.
8. Design for parent or guardian involvement where minors are concerned.
9. Verify teacher identity and credentials before enabling teacher
   marketplace participation.
10. Keep payment processing abstracted until provider eligibility,
    safeguarding, operational and legal requirements are established.
11. Automate builds and tests where practical.
12. Verify desktop and mobile behaviour after relevant interface changes.
13. Commit small, coherent changes with meaningful messages.
14. Maintain documentation alongside implementation.

## 12. Sprint 0 completion record

### Scope completed

- Repository and branch inspection.
- Existing project structure inspection.
- Jekyll configuration and dependency inspection.
- GitHub Actions workflow inspection.
- Existing website layout, include and asset inspection.
- JavaScript and authentication prototype inspection.
- Course and classroom data inspection.
- Initial security and safeguarding gap assessment.
- Local dependency verification.
- Successful local Jekyll production build.
- Technical findings and recommendations documented.

### Build verification

The following command completed successfully:

```bash
bundle exec jekyll build --destination /tmp/adassa-academy-sprint0-build --trace
```

The generated output was placed outside the repository.

### Outstanding matters

The findings in Section 10 remain open for their respective development
tasks. Documenting them does not constitute resolving them.

### Sprint 0 exit criteria

Sprint 0 is considered ready for closure when:

- The technical baseline has been reviewed and committed.
- The working tree is clean after the commit.
- The successful local build result is recorded.
- Outstanding findings have been carried into the development backlog.

## 13. Sprint 1 preparation

Sprint 1 should establish a reliable, secure development foundation
before implementing the full Academy application.

Recommended sequence:

1. Reproducible development environment and dependency management.
2. Modular JavaScript application structure.
3. Separate development and production Firebase environments.
4. Security foundation, including database rules and security headers.
5. Authentication: registration, sign-in, sign-out, email verification
   and password recovery.
6. Role and permission foundation for administrators, teachers,
   students and guardians.

The implementation sequence should be reconciled with the approved
product backlog before work begins.

---

**End of Sprint 0 Technical Baseline**
