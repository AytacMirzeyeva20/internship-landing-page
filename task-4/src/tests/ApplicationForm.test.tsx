import { describe, it, expect,vi, beforeEach} from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ApplicationForm from "../components/ApplicationForm";
import { submitApplication } from "../services/applicationApi";
vi.mock("../services/applicationApi", () => ({
  submitApplication: vi.fn().mockResolvedValue({
    message: "Müraciət uğurla göndərildi!",
  }),
}));
describe("ApplicationForm", () => {
    beforeEach(() => {
  vi.clearAllMocks();
});
  it("boş email daxil ediləndə xəta göstərməlidir", async () => {
    const user = userEvent.setup();

    render(<ApplicationForm />);

    const submitButton = screen.getByRole("button", {
      name: /müraciət et/i,
    });

    await user.click(submitButton);

    expect(screen.getByText("Email daxil edin.")).toBeInTheDocument();
  });
 it("düzgün məlumatlar daxil ediləndə uğur mesajı göstərməlidir", async () => {
  const user = userEvent.setup();

  render(<ApplicationForm />);

  await user.type(
    screen.getByLabelText("Email"),
    "aytac@gmail.com"
  );

  await user.type(
    screen.getByLabelText("Motivasiya məktubu"),
    "Mən Talora təcrübə proqramına qoşulmaq və proqramlaşdırma sahəsində biliklərimi inkişaf etdirmək istəyirəm. Real layihələrdə iştirak edərək yeni təcrübələr qazanmağı hədəfləyirəm."
  );

  await user.type(
    screen.getByLabelText("Portfolio URL (optional)"),
    "https://github.com"
  );

  await user.click(
    screen.getByRole("button", { name: /müraciət et/i })
  );

 expect( await screen.findByText("Müraciət uğurla göndərildi!",{},{ timeout: 3000 })).toBeInTheDocument();
});
it("server xətası olduqda error mesajı göstərməlidir", async () => {
  const user = userEvent.setup();

  vi.mocked(submitApplication).mockRejectedValue(
    new Error("Server error: 500")
  );

  render(<ApplicationForm />);

  await user.type(screen.getByLabelText("Email"), "aytac@gmail.com");

  await user.type(
    screen.getByLabelText("Motivasiya məktubu"),
    "Mən Talora təcrübə proqramına qoşulmaq və proqramlaşdırma sahəsində biliklərimi inkişaf etdirmək istəyirəm. Real layihələrdə iştirak edərək yeni təcrübələr qazanmağı hədəfləyirəm."
  );

  await user.click(
    screen.getByRole("button", { name: /müraciət et/i })
  );

  expect(
    await screen.findByText("Müraciət göndərilmədi.")
  ).toBeInTheDocument();
});
it("network xətası olduqda error mesajı göstərməlidir", async () => {
  const user = userEvent.setup();

  vi.mocked(submitApplication).mockRejectedValue(
    new Error("Network error")
  );

  render(<ApplicationForm />);

  await user.type(screen.getByLabelText("Email"), "aytac@gmail.com");

  await user.type(
    screen.getByLabelText("Motivasiya məktubu"),
    "Mən Talora təcrübə proqramına qoşulmaq və proqramlaşdırma sahəsində biliklərimi inkişaf etdirmək istəyirəm. Real layihələrdə iştirak edərək yeni təcrübələr qazanmağı hədəfləyirəm."
  );

  await user.click(
    screen.getByRole("button", { name: /müraciət et/i })
  );

  expect(
    await screen.findByText("Müraciət göndərilmədi.")
  ).toBeInTheDocument();
});
});