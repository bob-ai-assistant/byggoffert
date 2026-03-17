import { Quote } from "./types";

const STORAGE_KEY = "byggoffert_quotes";

export function getQuotes(): Quote[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export function getQuote(id: string): Quote | undefined {
  return getQuotes().find((q) => q.id === id);
}

export function saveQuote(quote: Quote): void {
  const quotes = getQuotes();
  const index = quotes.findIndex((q) => q.id === quote.id);
  if (index >= 0) {
    quotes[index] = quote;
  } else {
    quotes.unshift(quote);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(quotes));
}

export function deleteQuote(id: string): void {
  const quotes = getQuotes().filter((q) => q.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(quotes));
}

export function getNextQuoteNumber(): string {
  const quotes = getQuotes();
  const year = new Date().getFullYear();
  const thisYearQuotes = quotes.filter((q) =>
    q.quote_number?.startsWith(`BO-${year}-`)
  );
  const nextNum = thisYearQuotes.length + 1;
  return `BO-${year}-${String(nextNum).padStart(4, "0")}`;
}
