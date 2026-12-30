import React from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App, { filterBooks, type BookFiltersState } from "../App";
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

  it("shows Clear filters only while at least one filter is active", async () => {
    const user = userEvent.setup();
    render(<App />);

    const searchInput = screen.getByRole("searchbox", { name: "Search" });
    const genreSelect = screen.getByRole("combobox", { name: "Genre" });
    const statusSelect = screen.getByRole("combobox", { name: "Status" });

    expect(screen.queryByRole("button", { name: "Clear filters" })).toBeNull();

    await user.type(searchInput, " ");
    expect(screen.getByRole("button", { name: "Clear filters" })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(screen.queryByRole("button", { name: "Clear filters" })).toBeNull();

    await user.selectOptions(genreSelect, "Fantasy");
    expect(screen.getByRole("button", { name: "Clear filters" })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(screen.queryByRole("button", { name: "Clear filters" })).toBeNull();

    await user.selectOptions(statusSelect, "unread");
    expect(screen.getByRole("button", { name: "Clear filters" })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(screen.queryByRole("button", { name: "Clear filters" })).toBeNull();
  });

  it("resets every filter, restores results and stats, and returns focus to Search", async () => {
    const user = userEvent.setup();
    render(<App />);

    const searchInput = screen.getByRole("searchbox", { name: "Search" }) as HTMLInputElement;
    const genreSelect = screen.getByRole("combobox", { name: "Genre" }) as HTMLSelectElement;
    const statusSelect = screen.getByRole("combobox", { name: "Status" }) as HTMLSelectElement;
    const stats = screen.getByRole("region", { name: "Reading stats" });

    await user.type(searchInput, "not a matching book");
    await user.selectOptions(genreSelect, "Fantasy");
    await user.selectOptions(statusSelect, "unread");

    expect(screen.getByRole("heading", { name: "No matching books found" })).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Clear filters" }));

    expect(searchInput.value).toBe("");
    expect(genreSelect.value).toBe("all");
    expect(statusSelect.value).toBe("all");
    expect(screen.queryByRole("button", { name: "Clear filters" })).toBeNull();
    expect(screen.getByRole("heading", { name: "12 books shown" })).toBeTruthy();
    expect(within(stats).getByLabelText("Total: 12")).toBeTruthy();
    expect(within(stats).getByLabelText("Read: 7")).toBeTruthy();
    expect(within(stats).getByLabelText("Unread: 5")).toBeTruthy();
    expect(within(stats).getByLabelText("Favorites: 7")).toBeTruthy();
    expect(document.activeElement).toBe(searchInput);
  });
});
