# Refactor Plan: GitHub Pages Deployment

## Purpose

This refactor makes the project deployable from the `main` branch using the `/docs` directory, without changing the underlying learning workflow.

The goal is to keep the app static-hosting friendly and easy to contribute back upstream while preserving the current concept.

---

## Why this is needed

The repository is currently structured around Cloudflare Pages and a custom deployment flow. That works well for a hosted app, but the architecture is not as portable or repo-native as a GitHub Pages deployment.

For a more general-purpose fork, the app should:

- build as static assets
- deploy from the repository’s `main` branch
- output into `/docs`
- support relative asset paths for repository-hosted static hosting

---

## Target outcome

The repo should be able to:

- build a static site artifact into `/docs`
- host that artifact directly on GitHub Pages
- preserve content assets such as articles and deck JSON files
- work in a repository-hosted context without relying on Cloudflare-specific deployment conventions

---

## Proposed changes

### 1. Set Vite output to `/docs`

Configure the build to emit the final site into the `docs` folder instead of `dist`.

Example direction:

```ts
export default defineConfig({
  base: "./",
  build: {
    outDir: "docs",
  },
});
```

This makes the output suitable for GitHub Pages hosting from the default branch.

### 2. Use relative asset paths

The app should use relative paths for static assets so it works from a repository Pages URL and not only at the root domain.

This is important because GitHub Pages often serves the app from a project subpath such as:

```text
https://username.github.io/repo-name/
```

Using a relative base avoids broken asset paths when the site is not hosted at a root domain.

### 3. Keep generated content static

Any content used by the app at runtime should be copied into the built `docs` output. This includes article JSON and deck JSON if they are served directly.

The current approach of copying Agent content into the static output is aligned with this requirement.

### 4. Keep the app static and portable

The GitHub Pages version should remain a static front-end experience. That means:

- no reliance on Cloudflare runtime APIs for core navigation or UI
- no deployment dependence on a custom Pages project name
- no forced root-domain assumptions

---

## Migration strategy

### Step 1

Update the Vite configuration so the production build emits to `/docs`.

### Step 2

Ensure content assets are copied into that output directory.

### Step 3

Check asset loading and routing under the repo-hosted Pages path.

### Step 4

Commit the deployment-ready output and keep the change isolated from feature work.

---

## Verification plan

After the change, verify all of the following:

- `npm run build` succeeds
- the site is generated under `/docs`
- the homepage loads from the generated output
- article JSON files are present under `/docs/content`
- no broken asset references exist from the generated HTML

This is the minimal required proof before moving to any further product refactor work.

---

## Contribution impact

This change is safe, small, and upstream-friendly because it:

- improves static host portability
- preserves the app’s learning functionality
- does not require new content or a new curriculum
- keeps the repo easier to run and deploy in standard GitHub environments

---

## Final recommendation

Treat this as the first refactor step: make the repo hostable from `main` via `/docs` without changing learning logic or content. Once that is stable, the repo can move on to multi-learner and language-targeted architecture changes.
