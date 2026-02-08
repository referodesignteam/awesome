# AGENTS.md

## Scope of this repo

This repository/branch is a **static asset host** (GitHub Pages-style) for Awesome-list badges and the custom domain.

- **No build system** and **no automated tests** are expected here.
- Most changes will be edits/additions to **SVG badge files** in the repo root.

## Repo layout

- `badge.svg`: Badge (with gradients/mask + embedded paths).
- `badge-flat.svg`, `badge-flat2.svg`: Flat/minified variants.
- `mentioned-badge.svg`, `mentioned-badge-flat.svg`: “Mentioned in an Awesome list” variants.
- `CNAME`: Custom domain (currently `awesome.re`).

## Making changes safely

### SVG guidelines

- **Preserve the rendered size** unless intentionally changing the badge format:
  - Current badges are `110x20` (see `width`/`height` and/or `viewBox`).
- **Keep SVGs self-contained** (no external fonts/images).
- **Prefer optimized/minified output** to reduce file size.
  - If you have `svgo` available locally, it’s a good optional step:

```bash
npx -y svgo *.svg
```

### Domain (CNAME)

- Only change `CNAME` if you intend to change the published domain.

## Validation (quick checks)

- **Basic sanity**: ensure the SVG remains valid XML and renders.
  - Open the SVG in a browser, or (if available) run:

```bash
python - <<'PY'
import sys, xml.etree.ElementTree as ET
for p in sys.argv[1:]:
    ET.parse(p)
print("OK")
PY badge.svg badge-flat.svg badge-flat2.svg mentioned-badge.svg mentioned-badge-flat.svg
```

- **Diff review**: badges are easy to accidentally reformat; confirm `git diff` only contains intended changes.

## Contribution notes for agents

- Keep edits **small and targeted** (these files are used as hotlinked assets).
- If adding a new badge, prefer following existing naming conventions (`*-badge*.svg`, `badge-*.svg`) and keep dimensions consistent.
