import { describe, expect, it } from "vitest";
import { filterBooks, type BookFiltersState } from "../App";
import { books } from "../data/books";

const defaultFilters: BookFiltersState = {
  searchTerm: "",
  selectedGenre: "all",
  readingStatus: "all"
};

describe("filterBooks", () => {
  it.each([
    ["hobbit", "HOBBIT", "The Hobbit"],
    ["tolkien", "TOLKIEN", "The Hobbit"]
  ])("returns the same results for %s and %s searches", (lowercase, uppercase, title) => {
    const lowercaseResults = filterBooks(books, {
      ...defaultFilters,
      searchTerm: lowercase
    });
    const uppercaseResults = filterBooks(books, {
      ...defaultFilters,
      searchTerm: uppercase
    });

    expect(lowercaseResults).toEqual(uppercaseResults);
    expect(lowercaseResults.map((book) => book.title)).toEqual([title]);
  });

  it("filters by genre and reading status together", () => {
    const results = filterBooks(books, {
      ...defaultFilters,
      selectedGenre: "Fantasy",
      readingStatus: "unread"
    });

    expect(results.map((book) => book.title)).toEqual(["The Night Circus"]);
  });
});
