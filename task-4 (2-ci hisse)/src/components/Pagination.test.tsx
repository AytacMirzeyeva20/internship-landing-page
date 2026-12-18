import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { it, expect } from "vitest";
import Pagination from "./Pagination";
import { fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => {
  cleanup();
});


it("should render pagination buttons", () => {
  render(
    <Pagination currentPage={2}  totalPages={5} setCurrentPage={() => {}} />
  );

  expect(screen.getByText("First")).toBeInTheDocument();
  expect(screen.getByText("Previous")).toBeInTheDocument();
  expect(screen.getByText("Next")).toBeInTheDocument();
  expect(screen.getByText("2 / 5")).toBeInTheDocument();
});

it("should go to next page", () => {
  const setCurrentPage = vi.fn();

  render(
    <Pagination  currentPage={2}  totalPages={5}   setCurrentPage={setCurrentPage} />
  );

  fireEvent.click(screen.getByText("Next"));
  expect(setCurrentPage).toHaveBeenCalledWith(3);
});

it("should disable Previous and Next buttons correctly", () => {
  const setCurrentPage = vi.fn();

  const { rerender } = render(
    <Pagination  currentPage={1}  totalPages={5}  setCurrentPage={setCurrentPage}/>
  );

  expect(screen.getByText("Previous")).toBeDisabled();

  rerender(
    <Pagination  currentPage={5}  totalPages={5}  setCurrentPage={setCurrentPage}/>
  );

  expect(screen.getByText("Next")).toBeDisabled();
});