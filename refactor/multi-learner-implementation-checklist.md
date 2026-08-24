# Multi-Learner Implementation Checklist

## Goal

Refactor the app so it can support multiple learners and language-targeted behavior without adding new content or changing the existing learning loop.

---

## Phase 1: App configuration

- [ ] Add a central app config module for defaults
- [ ] Define default learner ID and default target language
- [ ] Define default UI locale and rendering settings
- [ ] Add a small type definition for learner preferences
- [ ] Remove any reliance on hardcoded single-user assumptions from the app shell

## Phase 2: Learner model

- [ ] Create a `LearnerProfile` type
- [ ] Add `id`, `name`, `targetLanguage`, `nativeLanguage`, `level`, `knownWords`, `preferences`
- [ ] Keep the model simple and not tied to database or backend complexity
- [ ] Ensure the default app still works with a single default learner profile

## Phase 3: App state

- [ ] Add a small app state or context for the active learner
- [ ] Add active language target to the app state
- [ ] Add user preference accessors for translation / phonetics / audio
- [ ] Make learner selection explicit rather than implicit in component logic
- [ ] Ensure the active learner can be switched without reloading the page

## Phase 4: Data and content abstraction

- [ ] Extract article fetching into a dedicated content service
- [ ] Define a minimal `ContentSource` abstraction
- [ ] Keep the current article JSON structure compatible with the service
- [ ] Ensure content loading is isolated from page components
- [ ] Keep this refactor content-neutral; no new lessons or cards are needed

## Phase 5: Reader refactor

- [ ] Make the reader render using configuration instead of hardcoded assumptions
- [ ] Gate phonetic display behind a config flag
- [ ] Gate translation display behind a config flag
- [ ] Gate audio controls behind a config flag
- [ ] Remove hardcoded Chinese-specific display assumptions from render logic
- [ ] Keep existing article rendering behavior intact when default settings are used

## Phase 6: Dashboard refactor

- [ ] Show active learner context in the dashboard
- [ ] Render learner-specific article filtering or metadata if applicable
- [ ] Keep the dashboard simple and status-focused
- [ ] Do not add a complex permission or auth model in this phase

## Phase 7: Review refactor

- [ ] Tie review queue to the active learner
- [ ] Ensure due card counts are computed with the selected learner in mind
- [ ] Keep the same spaced repetition logic intact
- [ ] Ensure default review behavior still works without new content

## Phase 8: Build and deployment validation

- [ ] Confirm the app still builds with the GitHub Pages `/docs` output
- [ ] Check that generated article content is copied into the output folder
- [ ] Verify that asset paths resolve correctly under a repo-hosted Pages path
- [ ] Re-run tests after the refactor
- [ ] Confirm no behavior regressions for the default single-learner case

## Phase 9: Upstream-friendly cleanup

- [ ] Ensure the architecture remains simple and readable
- [ ] Keep the refactor focused on structure, not content
- [ ] Remove temporary assumptions or hardcoded language strings introduced during development
- [ ] Verify the repo remains easy to contribute back upstream

---

## Definition of done

The refactor is done when:

- the app supports a clear learner profile model
- target language and learner state are explicit and configurable
- the content layer is abstracted and not page-bound
- the Reader is render-configurable instead of language-fixed
- the review flow is learner-aware
- the GitHub Pages `/docs` deployment still works
- all existing tests still pass
