# Refactor Plan: Multi-Learner, Targeted-Language Support

## Purpose

This refactor makes the repository architecture support multiple learners and language-specific behavior without introducing new content or card sets.

The goal is to separate the app’s core learning mechanics from a single hardcoded learner profile and a single language-specific implementation.

---

## Why this is needed

The current app is effectively built around one user and one language context, with assumptions baked into the UI and reading flow. That makes it a good prototype, but not a reusable multi-learner app.

For a contribution-ready refactor, the app should be able to represent:

- multiple learner profiles
- different target language settings
- language-aware UI rendering
- learner-specific review progress
- configuration without rewriting app logic

---

## Non-goals

This refactor should not:

- add new articles or cards
- add a new content library
- alter the core spaced-repetition behavior
- replace the underlying reading/review loop

The objective is structural flexibility, not content growth.

---

## Target outcome

After the refactor, the app should support this conceptual model:

- each learner has their own profile
- each learner can have a target language and level
- app labels and metadata can be language-aware
- rendering logic can react to the active learner configuration
- the same content can be reused across multiple learner contexts without duplication

---

## Proposed architecture

### 1. Learner profile model

Add a shared learner profile interface.

Example:

```ts
interface LearnerProfile {
  id: string;
  name: string;
  targetLanguage: "zh" | "en" | "vi" | "other";
  nativeLanguage: "vi" | "en" | "other";
  level: "A1" | "A2" | "B1" | "B2" | "custom";
  knownWords: string[];
  preferences: {
    showTranslation: boolean;
    showPhonetics: boolean;
    useAudio: boolean;
    reviewMode: "spaced" | "linear";
  };
}
```

This replaces the current implicit “single learner” assumption.

### 2. App configuration layer

Introduce a small config layer responsible for:

- default learner
- default target language
- render settings
- UI labels
- deployment base / static hosting config

This keeps environment or learner state from being spread across components.

### 3. Content abstraction boundary

Create a content API layer that loads article data and exposes a consistent interface regardless of source or target language.

Example:

```ts
interface ContentSource {
  basePath: string;
  defaultLanguage: string;
  list(): Promise<ArticleSummary[]>;
  getById(id: string): Promise<Article>;
}
```

This separates storage concerns from rendering.

### 4. Language-aware rendering

Reader and dashboard components should not assume a single language-specific rendering path. Instead, they should check configuration such as:

- does this content use phonetics?
- does this language require romanization or translation overlays?
- should audio be shown?
- are labels formatted for a target language or a local UI locale?

This eliminates the current hardcoded assumptions found in Chinese-specific UI and word rendering logic.

### 5. Review flow tied to learner profile

The review queue should be computed per learner instead of implicitly using a single global state.

That means:

- learner ID is part of the review context
- due cards are filtered per learner
- progress is associated with the selected learner
- reusing the same app should not overwrite progress for another learner

---

## UI refactor strategy

### Dashboard

The dashboard should show:

- active learner identity
- target language context
- learner-specific article list or filtering
- review queue based on the active learner

### Reader

The reader should render according to active configuration rather than hardcoded assumptions.

It should support:

- `showPhonetics`
- `showTranslation`
- `useAudio`
- language-specific metadata labels

### Review

The review experience should use the same learner state so navigation, due counts, and progress are consistent.

---

## Data model recommendations

The app should keep a simple structure such as:

```ts
interface AppData {
  learners: LearnerProfile[];
  settings: {
    defaultLearnerId: string;
    defaultLanguage: string;
    uiLocale: string;
  };
}
```

This is enough to support future multi-learner use without forcing an immediate migration to a large backend.

---

## Refactor sequence

### Step 1: Extract configuration

Move app-wide labels, default learner settings, and route assumptions into one config module.

### Step 2: Add a learner profile type

Create the learner model and keep the app default learner explicitly defined.

### Step 3: Add contextual app state

Introduce a lightweight state layer to manage:

- active learner
- target language
- preferences

### Step 4: Refactor content loading

Load articles through a content service rather than embedded, page-specific fetch logic.

### Step 5: Make Reader language-neutral

Pull phonetic and translation behavior behind config-driven flags.

### Step 6: Make Review learner-aware

Tie review state and due counts to the selected learner profile.

### Step 7: Validate the default single-learner usage still works

This keeps the app backward compatible while expanding the architecture.

---

## Risk areas

### 1. Hardcoded education assumptions

The biggest risk is that the app still assumes Chinese rendering or pinyin logic across components. That needs to be isolated before broader refactoring.

### 2. UI churn

Avoid rewriting the entire UI at once. Keep the same product flow while refactoring the state and rendering gates.

### 3. Over-engineering

This is not a full app framework refactor. Keep it simple: config + profile + rendering abstractions + content service.

---

## Recommended files to touch

Likely refactor targets include:

- `src/main.tsx`
- `src/pages/Dashboard.tsx`
- `src/pages/Reader.tsx`
- `src/pages/Review.tsx`
- `src/speak.ts`
- `src/components/SpeakButton.tsx`
- `vite.config.ts`

No new content files are required for this refactor.

---

## Final recommendation

The right first architecture change is to make the app learner-aware and config-driven, while preserving the current learning loop. This gives the project a cleaner foundation for future growth without changing the existing educational concept.
