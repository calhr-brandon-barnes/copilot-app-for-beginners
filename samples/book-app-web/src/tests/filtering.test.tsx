import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { filterBooks, type BookFiltersState } from "../App";
import { BookFilters } from "../components/BookFilters";
import { books } from "../data/books";

const defaultFilters: BookFiltersState = {
  searchTerm: "",
  selectedGenre: "all",
  readingStatus: "all"
};

describe("filterBooks", () => {
  it("matches title and author searches without depending on letter case", () => {
    const results = filterBooks(books, {
      ...defaultFilters,
      searchTerm: "hobbit"
    });

    expect(results.map((book) => book.title)).toEqual(["The Hobbit"]);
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

describe("BookFilters", () => {
  it("uses clear labels and updates each filter", async () => {
    const user = userEvent.setup();
    const onSearchTermChange = vi.fn();
    const onGenreChange = vi.fn();
    const onReadingStatusChange = vi.fn();

    render(
      <BookFilters
        genres={["Fantasy", "Mystery"]}
        searchTerm=""
        selectedGenre="all"
        readingStatus="all"
        onSearchTermChange={onSearchTermChange}
        onGenreChange={onGenreChange}
        onReadingStatusChange={onReadingStatusChange}
      />
    );

    await user.type(screen.getByRole("searchbox", { name: "Search books" }), "Kindred");
    await user.selectOptions(screen.getByRole("combobox", { name: "Genre" }), "Fantasy");
    await user.selectOptions(screen.getByRole("combobox", { name: "Reading status" }), "read");

    expect(onSearchTermChange).toHaveBeenLastCalledWith("d");
    expect(onGenreChange).toHaveBeenCalledWith("Fantasy");
    expect(onReadingStatusChange).toHaveBeenCalledWith("read");
  });
});
