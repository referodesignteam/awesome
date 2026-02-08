# AGENTS.md

## Project Overview

This repository is a fork of [sindresorhus/awesome](https://github.com/sindresorhus/awesome), the original meta-list that curates high-quality "Awesome" lists on GitHub. The website is hosted at [awesome.re](https://awesome.re).

## Repository Structure

The repository has two primary branches with distinct purposes:

### `main` branch — The Awesome List

Contains the curated list of awesome lists and all supporting documentation:

- `readme.md` — The main curated list of awesome lists, organized by category (Platforms, Programming Languages, Front-End Development, etc.).
- `awesome.md` — The "Awesome manifesto" describing what qualifies as awesome and badge usage.
- `contributing.md` — Contribution guidelines for adding lists or items.
- `create-list.md` — Instructions for creating a new awesome list.
- `pull_request_template.md` — Detailed PR checklist and requirements for submitting new awesome lists.
- `code-of-conduct.md` — Contributor Code of Conduct.
- `.github/workflows/main.yml` — CI workflow that runs `awesome-lint` on PRs modifying `readme.md`.
- `.github/workflows/repo_linter.sh` — Script that extracts new list URLs from PR diffs and lints them with `awesome-lint`.

### `gh-pages` branch — Badge Assets & Domain

Hosts the static assets served at `awesome.re`:

- `badge.svg`, `badge-flat.svg`, `badge-flat2.svg` — Awesome badges for lists to display.
- `mentioned-badge.svg`, `mentioned-badge-flat.svg` — "Mentioned in Awesome" badges for projects featured in an awesome list.
- `CNAME` — Custom domain configuration pointing to `awesome.re`.

## Formatting and Style Conventions

### EditorConfig

The project uses `.editorconfig` with the following settings:

- **Indentation**: Tabs (not spaces)
- **Line endings**: LF
- **Charset**: UTF-8
- **Trailing whitespace**: Trimmed
- **Final newline**: Inserted

### Markdown Conventions for `readme.md`

When editing the main list on the `main` branch:

- Each entry follows the format: `- [Name](URL#readme) - Short description ending in a period.`
- Descriptions start with an uppercase character and end with a period.
- List entries link to the repository URL with `#readme` appended.
- New entries should be added at the bottom of their appropriate category.
- Entry titles should be in title case.
- The link and description are separated by a dash (` - `).
- Do not use hard-wrapping.
- No CI badges should appear in the readme.

### Naming Conventions

- Use consistent and correct project names (e.g., `Node.js` not `NodeJS` or `node.js`).
- List repo names should be lowercase slug format: `awesome-name-of-list`.
- List heading titles should be in title case: `# Awesome Name of List`.

## CI / Linting

- The CI workflow (`.github/workflows/main.yml`) runs only on pull requests to `main` that modify `readme.md`.
- It uses a custom shell script that extracts newly added list URLs from the diff and runs [`awesome-lint`](https://github.com/sindresorhus/awesome-lint) on the referenced repository.
- Before submitting changes to `readme.md`, ensure the linked awesome list passes `awesome-lint`.

## Pull Request Guidelines

When adding a new awesome list to `readme.md`:

- PR title format: `Add Name of List` (no "Awesome" prefix, no lowercase, no past tense).
- Include the list URL and a brief explanation of why it should be included.
- The linked list must have been around for at least 30 days.
- The linked list must have a `Contents` section (not "Table of Contents").
- The linked list must use a Creative Commons license (CC0 recommended), not a code license.
- The linked list must include contribution guidelines in a `contributing.md` file.
- The linked list must include an Awesome badge linking back to this repository.
- No blockchain-related lists.

## SVG Badge Assets (gh-pages)

The badge SVG files on `gh-pages` should not be modified unless there is a specific design update. These are served publicly at `awesome.re/badge.svg`, etc., and are used by hundreds of awesome lists across GitHub.
