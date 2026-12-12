# ADASSA Academy Firebase Environments

## 1. Purpose

ADASSA Academy uses separate Firebase projects for development and
production. This separation protects live application data and services
from development and testing activities.

The public Academy website continues to use Jekyll and GitHub Pages.
Firebase provides application services as they are introduced.

## 2. Firebase projects

| Environment | Project ID | Project number |
|---|---|---:|
| Development | adassa-academy-dev | 700702132739 |
| Production | adassa-academy-prod | 903718144479 |

These projects are dedicated to ADASSA Academy.

The following existing projects are independent and must not be used
for Academy development or production:

- Adassa Store: adassa-store-dfdd1
- Unused API Project: dev-proj-001

Do not delete, modify, or repurpose either project as part of Academy
development.

## 3. Repository configuration

The repository uses two Firebase CLI configuration files:

- firebase.json: Firebase service configuration. It is currently empty
  because no Firebase services have been initialized.
- .firebaserc: maps environment aliases to Firebase project IDs.

Current aliases:

| Alias | Firebase project |
|---|---|
| dev | adassa-academy-dev |
| prod | adassa-academy-prod |

Development is the default active project.

## 4. Selecting an environment

From the repository root, select the development or production alias
using the Firebase CLI command "firebase use dev" or "firebase use prod".

Run "firebase use" to display the active project and configured aliases.

For deployment and other service operations, explicitly specify
the target project using its full project ID. For example:

- Development: firebase deploy --project adassa-academy-dev
- Production: firebase deploy --project adassa-academy-prod

Using full project IDs makes the intended target unambiguous.

No Firebase services are currently configured for deployment.
These commands describe future usage only.

Always verify the target project before performing an operation.
Production access must also be controlled through Google Cloud IAM
permissions and appropriate deployment approvals.

## 5. Environment separation

Development and production must maintain independent resources:

- Authentication users and providers
- Cloud Firestore databases, rules, and indexes
- Cloud Functions and their configuration
- App Check registrations and enforcement
- Storage buckets and security rules, if required

Never use production user data as development test data.
Use synthetic or appropriately anonymized test data.

Before creating a Firestore database, deliberately select its
location. Consider latency, data residency, availability, and cost.

## 6. Application configuration and secrets

Client-side Firebase configuration identifies the Firebase project.
It is not a substitute for security rules or access controls.

When the Academy application begins using Firebase, its client
configuration must identify the intended environment. Development
builds must not silently connect to production.

Never commit service-account private keys, application secrets,
or production credentials in development configuration.

Use an approved secret-management mechanism for sensitive values.
Never embed Firebase service-account credentials in browser JavaScript.

## 7. Local development and emulators

Firebase Emulator Suite will be introduced when the relevant
Firebase services are implemented.

Use emulators for local development and automated tests wherever
practical. Emulator data must remain separate from production data.

Do not connect local tests to production services.

## 8. Git and configuration protection

The repository .gitignore excludes:

- Local .env files and environment-specific variants
- Firebase service-account JSON credentials
- Firebase emulator state and local runtime configuration
- Firebase debug logs
- Generated Jekyll output and Node.js dependencies

The following files remain eligible for version control:

- .envrc
- .env.example
- .firebaserc
- firebase.json

Review staged files before every commit to ensure that credentials
and local secrets are not included.

## 9. Firebase CLI development tooling

Firebase CLI is installed as a project-level development dependency.

The repository currently pins Firebase CLI to version 15.37.0
in package.json. The package-lock.json file records the resolved
dependency tree and must be committed alongside package.json.

Use the project-local CLI through npm:

- Display the installed version: npx firebase --version
- Select development: npx firebase use dev
- Select production: npx firebase use prod

Run npm ci after cloning the repository or when restoring the
dependencies recorded in package-lock.json.

### Dependency security status

As of 12 December 2026, npm audit reports 15 vulnerabilities
in the Firebase CLI development dependency tree:

- 14 moderate vulnerabilities
- 1 high-severity vulnerability

The high-severity finding affects the installed tar@7.5.24
dependency. The moderate findings affect transitive dependencies.

Running npm audit fix did not resolve the findings. Firebase CLI
15.39.0 was evaluated as a candidate but was not adopted. Both
15.37.0 and 15.39.0 declare the same direct tar dependency range.

Do not use npm audit fix --force or force incompatible dependency
overrides as an automatic workaround.

Reassess the dependency tree when evaluating future Firebase CLI
updates. Run npm audit and the Academy test suite after dependency
changes.

These findings concern development tooling and do not establish
that the Academy application itself has the reported vulnerabilities.
