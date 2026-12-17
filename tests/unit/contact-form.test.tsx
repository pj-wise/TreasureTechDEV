// @vitest-environment jsdom
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/forms/contact-form";
import en from "@/messages/en.json";
import es from "@/messages/es.json";

function setup(messages: typeof en = en, locale = "en") {
  const user = userEvent.setup();
  render(
    <NextIntlClientProvider locale={locale} messages={{ contact: { form: messages.contact.form } }}>
      <ContactForm />
    </NextIntlClientProvider>,
  );
  return user;
}

async function fillValid(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/your name/i), "Ada Lovelace");
  await user.type(screen.getByLabelText(/^email/i), "ada@example.com");
  await user.selectOptions(screen.getByLabelText(/project type/i), "custom");
  await user.click(screen.getByLabelText("Design"));
  await user.type(screen.getByLabelText(/project details/i), "A bilingual site for our restaurant group, please.");
  await user.click(screen.getByLabelText(/you can reach me/i));
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("<ContactForm />", () => {
  it("shows localized, linked errors and an error summary on empty submit", async () => {
    const user = setup();
    await user.click(screen.getByRole("button", { name: /send inquiry/i }));
    expect(await screen.findByText("Please enter your name.")).toBeInTheDocument();
    expect(screen.getByText("Please choose a project type.")).toBeInTheDocument();
    expect(screen.getByText("Please confirm we may contact you.")).toBeInTheDocument();
    const name = screen.getByLabelText(/your name/i);
    expect(name).toHaveAttribute("aria-invalid", "true");
    expect(name.getAttribute("aria-describedby")).toBeTruthy();
    expect(screen.getAllByRole("alert")[0]).toHaveTextContent(/Please fix \d+ fields below/);
  });

  it("localizes validation messages (Spanish)", async () => {
    const user = setup(es as typeof en, "es");
    await user.click(screen.getByRole("button", { name: es.contact.form.submit }));
    expect(await screen.findByText(es.contact.form.errors.nameRequired)).toBeInTheDocument();
  });

  it("submits valid data and shows the success state", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    const user = setup();
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: /send inquiry/i }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Inquiry received."));
    const payload = JSON.parse(fetchMock.mock.calls[0][1]!.body as string);
    expect(payload).toMatchObject({ name: "Ada Lovelace", projectType: "custom", services: ["design"], consent: true, website: "" });
  });

  it("shows the failure state with direct contact details when the API fails", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("{}", { status: 503 }));
    const user = setup();
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: /send inquiry/i }));
    const alert = await screen.findByText("Your message could not be sent.");
    expect(alert).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "info@treasuretech.dev" })).toHaveAttribute("href", "mailto:info@treasuretech.dev");
  });
});
