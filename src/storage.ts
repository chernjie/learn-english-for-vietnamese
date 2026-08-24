export interface CardRecord {
  id: string;
  front: string;
  pinyin: string;
  definition: string;
  example: string;
  exampleTranslation: string;
  due?: string;
}

export interface ReviewProgress {
  due: string;
  interval: number;
  ease: number;
  reps: number;
  lapses: number;
  lastReviewed: string | null;
}

export interface ReviewState {
  version: 1;
  updatedAt: string;
  cards: Record<string, ReviewProgress>;
}

const STORAGE_KEY = "learn-english-review-state";

function canonicalAppBase(): URL {
  const url = new URL(document.baseURI);
  const pathname = url.pathname.endsWith("/") ? url.pathname : `${url.pathname.replace(/\/+$/, "")}/`;
  url.pathname = pathname;
  url.search = "";
  url.hash = "";
  return url;
}

export function resolveContentUrl(path: string): string {
  const appRoot = canonicalAppBase().toString();
  return new URL(path.replace(/^\/+/, ""), appRoot).toString();
}

export function buildPageHref(page: "review" | "read", id?: string): string {
  const params = new URLSearchParams({ page });
  if (id) params.set("id", id);

  // Keep this paired with the BrowserRouter basename in src/main.tsx.
  // The basename already includes the GitHub Pages project path, so the link
  // must stay relative to that root and not re-include the repo name.
  return `/?${params.toString()}`;
}

function createDefaultState(): ReviewState {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    cards: {},
  };
}

function normalizeProgressEntry(raw: unknown): ReviewProgress {
  const value = raw as Record<string, unknown> | undefined;
  const due = typeof value?.due === "string" ? value.due : new Date().toISOString();
  return {
    due,
    interval: Number(value?.interval ?? 0),
    ease: Number(value?.ease ?? 2.5),
    reps: Number(value?.reps ?? 0),
    lapses: Number(value?.lapses ?? 0),
    lastReviewed: typeof value?.lastReviewed === "string" ? value.lastReviewed : null,
  };
}

export function readStoredProgress(): ReviewState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();

    const parsed = JSON.parse(raw) as Partial<ReviewState> & { cards?: Record<string, unknown> };
    if (!parsed || typeof parsed !== "object") return createDefaultState();

    const cards = parsed.cards && typeof parsed.cards === "object" ? parsed.cards : {};

    return {
      version: 1,
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
      cards: Object.fromEntries(
        Object.entries(cards).map(([cardId, value]) => [cardId, normalizeProgressEntry(value)])
      ),
    };
  } catch {
    return createDefaultState();
  }
}

export function writeStoredProgress(state: ReviewState) {
  const nextState: ReviewState = {
    version: 1,
    updatedAt: new Date().toISOString(),
    cards: state.cards,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
}

export function readStoredCards(): CardRecord[] {
  const state = readStoredProgress();
  return Object.entries(state.cards)
    .filter(([, progress]) => new Date(progress.due).getTime() <= Date.now())
    .map(([cardId, progress]) => ({
      id: cardId,
      front: cardId,
      pinyin: "",
      definition: "",
      example: "",
      exampleTranslation: "",
      due: progress.due,
    }));
}

export function writeStoredCards(cards: CardRecord[]) {
  const state = readStoredProgress();
  for (const card of cards) {
    const nextDue = card.due ?? new Date().toISOString();
    const current = state.cards[card.id] ?? { due: nextDue, interval: 0, ease: 2.5, reps: 0, lapses: 0, lastReviewed: null };
    state.cards[card.id] = { ...current, due: nextDue };
  }
  writeStoredProgress(state);
}

export function removeStoredCard(cardId: string) {
  const state = readStoredProgress();
  delete state.cards[cardId];
  writeStoredProgress(state);
  return state;
}

function normalizeDeckCard(deckId: string, card: Record<string, unknown>, index: number): CardRecord {
  const fallbackId = `${deckId}-${index}-${String(card.front ?? index)}`;
  return {
    id: typeof card.id === "string" && card.id ? card.id : fallbackId,
    front: String(card.front ?? ""),
    pinyin: String(card.pinyin ?? ""),
    definition: String(card.definition ?? ""),
    example: String(card.example ?? ""),
    exampleTranslation: String(card.exampleTranslation ?? ""),
  };
}

export async function hydrateStaticDeckCards(): Promise<CardRecord[]> {
  try {
    const deckIndexUrl = resolveContentUrl("/content/decks/index.json");
    const indexResponse = await fetch(deckIndexUrl);
    if (!indexResponse.ok) return [];
    const deckIndex = await indexResponse.json();

    if (Array.isArray(deckIndex) && deckIndex.length > 0 && "front" in deckIndex[0]) {
      return deckIndex.map((card: Record<string, unknown>, index: number) => normalizeDeckCard("default", card, index));
    }

    if (!Array.isArray(deckIndex)) return [];

    const cards: CardRecord[] = [];
    for (const entry of deckIndex) {
      const deckId = String(entry.id ?? "");
      if (!deckId) continue;
      const deckUrl = resolveContentUrl(`/content/decks/${deckId}.json`);
      const deckResponse = await fetch(deckUrl);
      if (!deckResponse.ok) continue;
      const deck = await deckResponse.json();
      const list = Array.isArray(deck?.cards) ? deck.cards : [];
      for (let i = 0; i < list.length; i += 1) {
        cards.push(normalizeDeckCard(deckId, list[i] as Record<string, unknown>, i));
      }
    }

    return cards;
  } catch {
    return [];
  }
}

export async function loadReviewCards(): Promise<CardRecord[]> {
  const staticCards = await hydrateStaticDeckCards();
  const state = readStoredProgress();
  const now = Date.now();

  return staticCards
    .map((card) => {
      const existing = state.cards[card.id];
      const due = existing?.due ?? new Date(now).toISOString();
      return { ...card, due };
    })
    .filter((card) => {
      const existing = state.cards[card.id];
      if (!existing) return true;
      return new Date(existing.due).getTime() <= now;
    });
}
