import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { it, expect } from "vitest";
import { fireEvent } from "@testing-library/react";
import ApplicationForm from "./ApplicationForm";
import userEvent from "@testing-library/user-event";
import { waitFor } from "@testing-library/react";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => {
  cleanup();
});
it("should render application form fields", () => {
  render(<ApplicationForm />);

  expect(screen.getByPlaceholderText("Full Name...")).toBeInTheDocument();
  expect(screen.getByPlaceholderText("Email...")).toBeInTheDocument();
  expect(screen.getByText("Select Position")).toBeInTheDocument();
  expect(screen.getByText("Submit Application")).toBeInTheDocument();
});

it("should update form inputs", () => {
  render(<ApplicationForm />);

  const nameInput = screen.getByPlaceholderText("Full Name...");
  const emailInput = screen.getByPlaceholderText("Email...");

  fireEvent.change(nameInput, {
    target: { value: "Ali" },
  });

  fireEvent.change(emailInput, {
    target: { value: "ali@gmail.com" },
  });

  expect(nameInput).toHaveValue("Ali");
  expect(emailInput).toHaveValue("ali@gmail.com");
});

it("should show submitting state", async () => {
  const user = userEvent.setup();
  render(<ApplicationForm />);
  const button = screen.getByText("Submit Application");
  await user.click(button);
  expect(screen.getByText("Submitting...")).toBeInTheDocument();
  expect(screen.getByText("Submitting...")).toBeDisabled();
});

it("should show success message and clear form", async () => {
  const user = userEvent.setup();
  render(<ApplicationForm />);
  await user.type(screen.getByPlaceholderText("Full Name..."), "Ali");
  await user.type(screen.getByPlaceholderText("Email..."), "ali@gmail.com");
  await user.selectOptions(screen.getByRole("combobox"), "frontend");
  await user.click(screen.getByText("Submit Application"));
  await waitFor(() => {
    expect(
      screen.getByText("Application submitted successfully!")
    ).toBeInTheDocument();
    
  },{ timeout: 3000 });

  expect(screen.getByPlaceholderText("Full Name...")).toHaveValue("");
  expect(screen.getByPlaceholderText("Email...")).toHaveValue("");
  expect(screen.getByRole("combobox")).toHaveValue("");
});

it("should hide success message when user types again", async () => {
  const user = userEvent.setup();
  render(<ApplicationForm />);
  await user.type(screen.getByPlaceholderText("Full Name..."), "Ali");
  await user.type(screen.getByPlaceholderText("Email..."), "ali@gmail.com");
  await user.selectOptions(screen.getByRole("combobox"), "frontend");
  await user.click(screen.getByText("Submit Application"));
  await screen.findByText("Application submitted successfully!", {}, {timeout: 3000,});
  await user.type(screen.getByPlaceholderText("Full Name..."), "A");
  expect(
    screen.queryByText("Application submitted successfully!")
  ).not.toBeInTheDocument();
});