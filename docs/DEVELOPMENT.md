# ADASSA Academy — Development Guide

## 1. Overview

ADASSA Academy uses Jekyll to generate a static website published through
GitHub Pages.

The development environment is standardised around:

| Component | Version |
|---|---|
| Ruby | 3.4.13 |
| Bundler | 4.0.23 |
| Jekyll | 3.10.0 |
| Node.js | 22 or later |
| npm | Version supplied with Node.js |
| Firebase CLI | 15.39.0 (project-local development dependency) |
| Dependency management | Bundler and npm with committed lockfiles |
| JavaScript tests | Node.js built-in test runner |
| CI/CD | GitHub Actions |
| CI runner | Ubuntu 24.04 |

The `.ruby-version` file defines the project's Ruby version.
The `Gemfile` declares its Ruby dependencies, while `Gemfile.lock`
records the resolved dependency versions.

## 2. Prerequisites

The recommended development environment is Ubuntu 24.04.

Install Node.js 22 or later and npm. The project uses the Node.js built-in
test runner and a locally installed Firebase CLI. A global Firebase CLI
installation is not required.

Install the system packages required to build Ruby and native gems:

```bash
sudo apt update

sudo apt install -y \
  build-essential \
  autoconf \
  bison \
  libssl-dev \
  libyaml-dev \
  libreadline-dev \
  zlib1g-dev \
  libffi-dev \
  libgdbm-dev \
  libncurses-dev \
  libdb-dev \
  git \
  curl
```

Install and configure rbenv and ruby-build.

Install rbenv:

    git clone https://github.com/rbenv/rbenv.git ~/.rbenv

Install the ruby-build plugin:

    mkdir -p ~/.rbenv/plugins

    git clone https://github.com/rbenv/ruby-build.git \
      ~/.rbenv/plugins/ruby-build

Configure rbenv in Bash by adding these lines to ~/.bashrc:

    export RBENV_ROOT="$HOME/.rbenv"
    export PATH="$RBENV_ROOT/bin:$PATH"
    eval "$(rbenv init - bash)"

Reload Bash:

    source ~/.bashrc

Verify the installation:

    rbenv --version
    ruby-build --version

The system Ruby installation should not be modified to support this project.
Use rbenv to manage the Academy's Ruby version independently.

## 3. Obtain the repository

### Existing local checkout

If the repository is already available locally, enter its directory:

```bash
cd ~/projects/adassa-academy
```

### New development environment

For a new developer who does not yet have the repository:

```bash
git clone https://github.com/Adassa-Enterprise-Solutions/adassa-academy.git
cd adassa-academy
```

## 4. Activate the project Ruby environment

The `.ruby-version` file specifies Ruby 3.4.13.

The `.envrc` file initialises rbenv and isolates the project's Ruby gem
paths from globally configured gem directories.

After entering the project directory, activate the environment:

```bash
source .envrc
```

This is a manual activation step. The project does not require direnv.

Install the specified Ruby version if it is not already installed:

```bash
rbenv install -s
rbenv rehash
```

Verify the selected Ruby version:

```bash
ruby --version
```

Expected version: Ruby 3.4.13.

## 5. Install Bundler

The project uses Bundler 4.0.23.

Install that version if it is not already available:

```bash
gem install bundler -v 4.0.23 --no-document
rbenv rehash
```

Verify:

```bash
bundle _4.0.23_ --version
```

## 6. Install project dependencies

Install the dependencies recorded in the lockfile:

```bash
bundle _4.0.23_ install
```

Verify that all dependencies are available:

```bash
bundle _4.0.23_ check
```

Do not delete `Gemfile.lock` or exclude it from version control.
The lockfile ensures developers and CI use consistent dependency versions.

When intentionally changing Ruby dependencies, update the Gemfile and run
Bundler to regenerate the lockfile. Review and commit both files together.

Install the JavaScript development dependencies from the committed lockfile:

```bash
npm ci
```

Run the JavaScript test suite:

```bash
npm test
```

The Firebase CLI is installed as a project development dependency. Verify
its version using:

```bash
npx firebase --version
```

Expected version: 15.39.0. Use the project-local CLI through `npx` rather
than relying on a globally installed version.

## 7. Build the website

Generate the static website:

```bash
bundle _4.0.23_ exec jekyll build
```

Jekyll generates the website in `_site/`.

The `_site/` directory contains generated output and must not be committed.

## 8. Run the local development server

Start the Jekyll development server:

```bash
bundle _4.0.23_ exec jekyll serve
```

Open the local website at:

http://127.0.0.1:4000/

Jekyll automatically rebuilds the website when relevant source files change.

Stop the server with Ctrl+C.

## 9. GitHub Actions

The repository uses two GitHub Actions workflows.

### Validation workflow

`.github/workflows/validate.yml`

This workflow runs on every branch push and on pull requests targeting
`main`. It:

1. Checks out the repository.
2. Sets up Node.js 22 and Ruby using `.ruby-version`.
3. Installs JavaScript dependencies using `npm ci`.
4. Runs the JavaScript test suite using `npm test`.
5. Builds the Jekyll website in the production environment.

### GitHub Pages deployment workflow

`.github/workflows/jekyll.yml`

This workflow:

1. Checks out the repository.
2. Configures Ruby using `.ruby-version`.
3. Installs dependencies using Bundler.
4. Builds the Jekyll website.
5. Uploads the generated GitHub Pages artifact.
6. Deploys the artifact to GitHub Pages.

Both workflows use Ubuntu 24.04. Production deployment is restricted to
pushes to `main`; the deployment workflow can also be started manually
from the GitHub Actions interface.

## 10. Development verification checklist

Before committing changes that affect the build environment, run:

```bash
ruby --version
bundle _4.0.23_ --version
bundle _4.0.23_ check
node --version
npm --version
npm test
npx firebase --version
bundle _4.0.23_ exec jekyll build
git diff --check
```

Confirm that the build completes successfully and that no unintended
generated files are included in the commit.

## 11. Dependency maintenance

Dependency changes must be deliberate and reviewed.

In particular:

- Keep Ruby aligned with `.ruby-version`.
- Keep Bundler aligned with `Gemfile.lock`.
- Commit Gemfile and Gemfile.lock changes together.
- Test the site build after dependency changes.
- Review dependency deprecations and security advisories before upgrades.
- Avoid unnecessary framework upgrades or changes to the existing Jekyll
  architecture.
