import { screen, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { Dashboard } from "../../src/pages/Dashboard";
import { makeArticleIndex, makeCards, mockFetch, jsonResponse, renderWithRouter } from "./helpers";

describe("Dashboard", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it("renders heading and tagline", async () => {
    mockFetch((url) => {
      if (url.includes("index.json")) return jsonResponse([]);
      return jsonResponse([]);
    });
    renderWithRouter(<Dashboard />);
    expect(screen.getByText("Learn Mandarin")).toBeInTheDocument();
    expect(screen.getByText("Read. Review. Repeat.")).toBeInTheDocument();
  });

  it("renders article list", async () => {
    const articles = makeArticleIndex(2);
    mockFetch((url) => {
      if (url.includes("index.json")) return jsonResponse(articles);
      return jsonResponse([]);
    });
    renderWithRouter(<Dashboard />);
    await waitFor(() => {
      expect(screen.getByText("Article 1")).toBeInTheDocument();
    });
    expect(screen.getByText("Article 2")).toBeInTheDocument();
  });

  it("article links point to a shareable query-param read view", async () => {
    const articles = makeArticleIndex(1);
    mockFetch((url) => {
      if (url.includes("index.json")) return jsonResponse(articles);
      return jsonResponse([]);
    });
    renderWithRouter(<Dashboard />);
    await waitFor(() => {
      expect(screen.getByText("Article 1")).toBeInTheDocument();
    });
    const link = screen.getByText("Article 1").closest("a");
    expect(link).toHaveAttribute("href", "/?page=read&id=article-1");
  });

  it("shows due count CTA when cards due", async () => {
    localStorage.setItem("learn-english-review-state", JSON.stringify({
      version: 1,
      updatedAt: new Date().toISOString(),
      cards: {
        "card-1": { due: new Date().toISOString(), reps: 0 },
        "card-2": { due: new Date().toISOString(), reps: 0 },
        "card-3": { due: new Date().toISOString(), reps: 0 },
        "card-4": { due: new Date().toISOString(), reps: 0 },
        "card-5": { due: new Date().toISOString(), reps: 0 },
      },
    }));
    mockFetch((url) => {
      if (url.includes("index.json")) return jsonResponse(makeArticleIndex(1));
      return jsonResponse([]);
    });
    renderWithRouter(<Dashboard />);
    await waitFor(() => {
      expect(screen.getByText("5 cards due for review")).toBeInTheDocument();
    });
  });

  it("shows due count CTA for a fresh learner when static cards are available", async () => {
    mockFetch((url) => {
      if (url.includes("/content/articles/index.json")) return jsonResponse(makeArticleIndex(1));
      if (url.includes("/content/decks/index.json")) return jsonResponse([{ id: "starter-deck" }]);
      if (url.includes("/content/decks/starter-deck.json")) return jsonResponse({ cards: makeCards(3) });
      return jsonResponse([]);
    });

    renderWithRouter(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText("3 cards due for review")).toBeInTheDocument();
    });
  });

  it("hides CTA when no cards due", async () => {
    localStorage.setItem("learn-english-review-state", JSON.stringify({ version: 1, updatedAt: new Date().toISOString(), cards: {} }));
    mockFetch((url) => {
      if (url.includes("index.json")) return jsonResponse(makeArticleIndex(1));
      return jsonResponse([]);
    });
    renderWithRouter(<Dashboard />);
    await waitFor(() => {
      expect(screen.getByText("Article 1")).toBeInTheDocument();
    });
    expect(screen.queryByText(/cards due for review/)).not.toBeInTheDocument();
  });

  it("empty state when no articles", async () => {
    mockFetch((url) => {
      if (url.includes("index.json")) return jsonResponse([]);
      return jsonResponse([]);
    });
    renderWithRouter(<Dashboard />);
    await waitFor(() => {
      expect(screen.getByText(/No articles yet/)).toBeInTheDocument();
    });
  });

  it("handles cards API failure gracefully", async () => {
    localStorage.setItem("learn-english-review-state", JSON.stringify({ version: 1, updatedAt: new Date().toISOString(), cards: {} }));
    mockFetch((url) => {
      if (url.includes("index.json")) return jsonResponse(makeArticleIndex(1));
      return Promise.reject(new Error("network error"));
    });
    renderWithRouter(<Dashboard />);
    await waitFor(() => {
      expect(screen.getByText("Article 1")).toBeInTheDocument();
    });
    // Should not crash, CTA should not appear
    expect(screen.queryByText(/cards due for review/)).not.toBeInTheDocument();
  });
});
