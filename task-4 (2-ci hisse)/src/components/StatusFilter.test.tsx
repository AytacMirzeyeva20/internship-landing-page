import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { it, expect } from "vitest";
import StatusFilter from "./StatusFilter";
import { fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";
afterEach(() => {
  cleanup();
});

it("should render all status options", () => {
  render(<StatusFilter status="all" setStatus={() => {}} />);

  expect(screen.getByText("All Statuses")).toBeInTheDocument();
  expect(screen.getByText("Pending")).toBeInTheDocument();
  expect(screen.getByText("Approved")).toBeInTheDocument();
  expect(screen.getByText("Rejected")).toBeInTheDocument();
});
it("should update status", () => {
  const setStatus = vi.fn();
  render(<StatusFilter status="all" setStatus={setStatus} />);
  const select = screen.getByRole("combobox");
  fireEvent.change(select, {target: { value: "pending" },});
  expect(setStatus).toHaveBeenCalledWith("pending");
});