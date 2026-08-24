export interface CardRecord {
  id: string;
  front: string;
  pinyin: string;
  definition: string;
  example: string;
  exampleTranslation: string;
  due?: string;
}

const STORAGE_KEY = "learn-english-cards";

export function readStoredCards(): CardRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeStoredCards(cards: CardRecord[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}

export function removeStoredCard(cardId: string) {
  const next = readStoredCards().filter(card => card.id !== cardId);
  writeStoredCards(next);
  return next;
}

function normalizeDeckCard(deckId: string, card: Record<string, unknown>, index: number): CardRecord {
  return {
    id: `${deckId}-${index}-${String(card.front ?? index)}`,
    front: String(card.front ?? ""),
    pinyin: String(card.pinyin ?? ""),
    definition: String(card.definition ?? ""),
    example: String(card.example ?? ""),
    exampleTranslation: String(card.exampleTranslation ?? ""),
  };
}

export async function hydrateStaticDeckCards(): Promise<CardRecord[]> {
  try {
    const indexResponse = await fetch("/content/decks/index.json");
    if (!indexResponse.ok) return [];
    const deckIndex = await indexResponse.json();
    if (!Array.isArray(deckIndex)) return [];

    const cards: CardRecord[] = [];
    for (const entry of deckIndex) {
      const deckId = String(entry.id ?? "");
      if (!deckId) continue;
      const deckResponse = await fetch(`/content/decks/${deckId}.json`);
      if (!deckResponse.ok) continue;
      const deck = await deckResponse.json();
      const list = Array.isArray(deck?.cards) ? deck.cards : [];
      for (let i = 0; i < list.length; i += 1) {
        cards.push(normalizeDeckCard(deckId, list[i] as Record<string, unknown>, i));
      }
    }

    if (cards.length > 0) {
      writeStoredCards(cards);
    }

    return cards;
  } catch {
    return [];
  }
}

export async function loadReviewCards(): Promise<CardRecord[]> {
  const stored = readStoredCards();
  if (stored.length > 0) return stored;

  const staticCards = await hydrateStaticDeckCards();
  if (staticCards.length > 0) writeStoredCards(staticCards);
  return staticCards;
}
