import React from "react";
import { useRef } from "react";
import type { ReadingStatus } from "../App";

type BookFiltersProps = {
  genres: string[];
  searchTerm: string;
  selectedGenre: string;
  readingStatus: ReadingStatus;
  hasActiveFilters: boolean;
  onSearchTermChange: (value: string) => void;
  onGenreChange: (value: string) => void;
  onReadingStatusChange: (value: ReadingStatus) => void;
  onClearFilters: () => void;
};

export function BookFilters({
  genres,
  searchTerm,
  selectedGenre,
  readingStatus,
  hasActiveFilters,
  onSearchTermChange,
  onGenreChange,
  onReadingStatusChange,
  onClearFilters
}: BookFiltersProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);

  const handleClearFilters = () => {
    onClearFilters();
    searchInputRef.current?.focus();
  };

  return (
    <search className="filters" aria-label="Book filters">
      <label>
        Search
        <input
          ref={searchInputRef}
          type="search"
          value={searchTerm}
          placeholder="Search by title or author"
          onChange={(event) => onSearchTermChange(event.target.value)}
        />
      </label>

      <label>
        Genre
        <select value={selectedGenre} onChange={(event) => onGenreChange(event.target.value)}>
          <option value="all">All genres</option>
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </label>

      <label>
        Status
        <select
          value={readingStatus}
          onChange={(event) => onReadingStatusChange(event.target.value as ReadingStatus)}
        >
          <option value="all">All books</option>
          <option value="read">Read</option>
          <option value="unread">Unread</option>
        </select>
      </label>

      {hasActiveFilters && (
        <button className="filters__clear" type="button" onClick={handleClearFilters}>
          Clear filters
        </button>
      )}
    </search>
  );
}
