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

### 3. Canonicalize URLs against the app root, not the current pathname

All internal navigation and static content fetches must resolve against the app’s root document base instead of the current route path.

This matters because a URL like:

```text
https://username.github.io/repo-name/?page=review
```

must stay rooted at `/repo-name/`, not resolve as a relative path from `/repo-name/foo/bar` or a nested route. The same rule applies to content URLs; they should be derived from the actual `document.baseURI` or from the top-level `index.html` location, not from `window.location.pathname` heuristics.

In practice, internal links should always include a leading slash before the query string, for example:

```text
/?page=review
/?page=read&id=morning-routine
```

and never:

```text
?page=review
?page=read&id=morning-routine
```

This avoids subtle path drift when the app is served from a project subpath and keeps the app predictable on static hosts.

### 4. Move page state to query params instead of push-state URLs

The app should not depend on push-state routes such as `/read/:id` or `/review` because those route paths are not portable when the app is embedded at the site root under a project Pages URL.

Instead, every page should remain at the top-level pathname and carry the active view in the query string, for example:

```text
/?page=read&id=morning-routine
/?page=review
```

This keeps the app working from a static host root, makes the links shareable, and avoids broken routing when the site is deployed beneath a repository path.

### 5. Keep generated content static

Any content used by the app at runtime should be copied into the built `docs` output. This includes article JSON and deck JSON if they are served directly.

The current approach of copying Agent content into the static output is aligned with this requirement.

### 6. Keep the app static and portable

The GitHub Pages version should remain a static front-end experience. That means:

- no reliance on Cloudflare runtime APIs for core navigation or UI
- no deployment dependence on a custom Pages project name
- no forced root-domain assumptions

### 7. Separate static content from learner state

The app should distinguish between:

- static content: articles, card decks, vocabulary metadata, lesson files
- learner state: due dates, review progress, FSRS scheduling data, known/learned status

This is important because static content is safe to serve from a JSON file on GitHub Pages, while learner progress should live in the browser rather than a server database.

### 8. Use browser-local persistence for review state only

For GitHub Pages, learner progress should be stored in browser-side storage rather than a Cloudflare D1 database or API-backed backend. The key design decision is that static content and learner state are kept separate:

- static content stays in generated JSON under `/docs/content`
- learner progress is stored in a small local JSON object keyed by card ID
- the app reloads static card data on demand instead of persisting full card objects in localStorage

The minimal persisted schema is:

```json
{
  "version": 1,
  "updatedAt": "2026-08-24T12:00:00Z",
  "cards": {
    "deck-1-0-hello": {
      "due": "2026-08-24T12:00:00Z",
      "interval": 0,
      "ease": 2.5,
      "reps": 0,
      "lapses": 0,
      "lastReviewed": null
    }
  }
}
```

This is enough for due-date scheduling and lightweight SRS bookkeeping without storing the whole static deck in the browser.

### 9. Add export/import support for learner data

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

Check asset loading and routing under the repo-hosted Pages path, and switch page state to query-param URLs so the app stays rooted at the top-level pathname.

### Step 4

Resolve every internal URL and static content fetch against the app root, using the actual document base or the packaged `index.html` location instead of current-path heuristics.

### Step 5

Separate the app’s static content from persistent learner state so the GitHub Pages build is not coupled to Cloudflare functions.

### Step 6

Implement a browser-side storage layer for review progress and FSRS data.

### Step 7

Add a simple export/import UI for learner progress so data can be moved between devices without a backend.

### Step 8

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

## Implementation checklist

### A. Build output and hosting

- [ ] Set Vite `base` to `./`
- [ ] Set build output to `docs`
- [ ] Confirm `docs/index.html` is generated from the app entry point
- [ ] Ensure the generated HTML references relative asset paths
- [ ] Use root-relative canonical URLs like `/?page=review` and `/?page=read&id=...` rather than bare query strings
- [ ] Resolve all static content and app URLs from the actual document base so the app works under `/repo-name/`
- [ ] Confirm all JSON content is copied into `docs/content`
- [ ] Validate the app loads correctly when served from a repository Pages URL

### B. Static content model

- [ ] Keep article JSON and deck JSON as static data files
- [ ] Keep a single index or a small static index list for article discovery
- [ ] Avoid backend-only assumptions in content reads
- [ ] Prefer deterministic file-based content over generated server state

### C. Browser-local learner state

- [ ] Add a storage abstraction that keeps static card content separate from learner review progress
- [ ] Store only the minimal progress payload: due date, interval, ease, reps, lapses, and last review time
- [ ] Keep the source-of-truth content in `/docs/content/*.json` and load it on demand instead of copying all cards into localStorage
- [ ] Design the data contract so progress can be exported as JSON later
- [ ] Ensure app state remains usable when the browser is reloaded or reopened

### D. Import/export workflow

- [ ] Add a simple export action for learner state
- [ ] Store export as JSON with a clear schema version field
- [ ] Add import logic to restore a learner export on another browser/device
- [ ] Validate that imported data merges cleanly with existing local state
- [ ] Provide a clear warning when importing will overwrite current progress

### E. App UX adjustments

- [ ] Add a lightweight “learner profile” selector if multiple learners share one device
- [ ] Keep the app’s current flow but switch review and card access to the local storage layer
- [ ] Keep the reading and flashcard screens functional even when no backend is present
- [ ] Preserve the app’s educational flow: read → review → repeat

---

## Technical constraints and boundaries

### Static host constraints

The GitHub Pages version should assume:

- no Cloudflare functions
- no D1 database access
- no server-side `/api/*` routes
- no dynamic backend storage
- no route rewrites or SPA fallback assumptions that depend on a server host
- no URL generation based on `window.location.pathname` heuristics when building app-root links or content fetches

The app may still have a static JSON content layer, but all review and progression state must be browser-local. Every page must remain mountable from a static `index.html` at the application root.

### Compatibility constraints

This refactor should not change the core concept of the app:

- short graded reading content
- vocabulary and cards from that content
- spaced repetition review
- low-friction, local-first learning

The project should remain lightweight and understandable, even if the deployment platform is simpler.

---

## Rollout plan

### Phase 1: static deployment

- [ ] get the app building to `/docs`
- [ ] validate static hosting works
- [ ] ensure content loads correctly

### Phase 2: local progress layer

- [ ] add browser-local storage abstraction
- [ ] migrate review state out of server API expectations
- [ ] keep the app usable offline or on a static host

### Phase 3: export/import support

- [ ] enable manual backup/restore for learner progress
- [ ] document the workflow for switching devices
- [ ] keep the data format small and readable

### Phase 4: multi-learner support

- [ ] allow multiple learner profiles in local storage
- [ ] keep profile state isolated by learner ID
- [ ] ensure due counts and card progression are learner-specific

---

## Risks and mitigations

### Risk: content and state are mixed together

Mitigation: clearly separate static content files from browser-local state and keep storage behind a dedicated adapter.

### Risk: local-only progress breaks the multi-device dream

Mitigation: export/import gives an easy recovery path without building a full backend upfront.

### Risk: static hosting is overused for dynamic features

Mitigation: keep dynamic behavior limited to browser-side state and keep the backend out of the core learn flow.

### Risk: build output becomes harder to inspect or debug

Mitigation: preserve the source app structure and keep the deployment artifact simple and predictable.

---

## Acceptance criteria

The GitHub Pages refactor is considered complete when:

- the app builds successfully into `/docs`
- the app is served correctly from GitHub Pages
- content is static and fetchable without a server runtime
- learner progress persists in browser-local storage
- review state survives reloads
- data can be exported and imported safely
- the app still works without Cloudflare Pages or D1
- no essential learning workflow is lost during the migration

---

## Final recommendation

Treat the GitHub Pages refactor as a static-first architecture migration, not as a feature rewrite. The core educational loop remains the same, but the storage model changes from Cloudflare-backed persistence to browser-local persistence. That is the right tradeoff for a small, family-focused, self-hosted learning app and it is the cleanest path toward a deployable GitHub Pages version without adding backend complexity.
