import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { it, expect, vi, afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import SearchBar from "./SearchBar";

afterEach(() => {
  cleanup();
});
it("should render search input", () => {
  render(<SearchBar search="" setSearch={() => {}} />);

  expect(screen.getByPlaceholderText("Search applications...")).toBeInTheDocument();
});

it("should update search input", () => {
  const setSearch = vi.fn();
  render(<SearchBar search="" setSearch={setSearch} />);
  const input = screen.getByPlaceholderText("Search applications...");
  fireEvent.change(input, { target: { value: "Ali" } });
  expect(setSearch).toHaveBeenCalledTimes(1);
  expect(setSearch).toHaveBeenCalledWith("Ali");
});