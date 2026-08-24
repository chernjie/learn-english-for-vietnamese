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

### 5. Separate static content from learner state

The app should distinguish between:

- static content: articles, card decks, vocabulary metadata, lesson files
- learner state: due dates, review progress, FSRS scheduling data, known/learned status

This is important because static content is safe to serve from a JSON file on GitHub Pages, while learner progress should live in the browser rather than a server database.

### 6. Use browser-local persistence for review state

For GitHub Pages, learner progress should be stored in browser-side storage rather than a Cloudflare D1 database or API-backed backend.

Recommended directions:

- localStorage for a simple first version
- IndexedDB for a more robust structured approach
- a storage adapter that keeps the rest of the app agnostic to the exact implementation

This preserves the spaced-repetition logic while removing the strict requirement for server persistence.

### 7. Add export/import support for learner data

Because browser-local progress is device-specific, the app should provide a small backup flow:

- export learner state to a JSON file
- import a previous export on another device
- keep the structure small and human-readable

This makes the app portable across devices without forcing a backend or cloud sync layer.

---

## Migration strategy

### Step 1

Update the Vite configuration so the production build emits to `/docs`.

### Step 2

Ensure content assets are copied into that output directory.

### Step 3

Check asset loading and routing under the repo-hosted Pages path.

### Step 4

Separate the app’s static content from persistent learner state so the GitHub Pages build is not coupled to Cloudflare functions.

### Step 5

Implement a browser-side storage layer for review progress and FSRS data.

### Step 6

Add a simple export/import UI for learner progress so data can be moved between devices without a backend.

### Step 7

Commit the deployment-ready output and keep the change isolated from feature work.

---

## Verification plan

After the change, verify all of the following:

- `npm run build` succeeds
- the site is generated under `/docs`
- the homepage loads from the generated output
- article JSON files are present under `/docs/content`
- no broken asset references exist from the generated HTML
- learner progress is able to persist in browser-side storage
- export/import of learner data works without a backend
- the app still functions when content is static-only and review state is local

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
