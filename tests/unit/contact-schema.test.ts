import { describe, expect, it } from "vitest";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";

const valid: ContactInput = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  phone: "",
  company: "",
  projectType: "custom",
  services: ["design", "development"],
  budget: "",
  timeline: "flexible",
  message: "We need a new multilingual website for our shop.",
  consent: true,
  website: "",
  locale: "en",
};

const errorKeys = (input: unknown) => {
  const r = contactSchema.safeParse(input);
  return r.success ? [] : r.error.issues.map((i) => `${i.path.join(".")}:${i.message}`);
};

describe("contactSchema", () => {
  it("accepts a complete, valid inquiry", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("returns translation keys for each invalid field", () => {
    const keys = errorKeys({ ...valid, name: "A", email: "nope", phone: "abc", message: "short", consent: false, projectType: undefined });
    expect(keys).toEqual(
      expect.arrayContaining(["name:nameRequired", "email:emailInvalid", "phone:phoneInvalid", "message:messageShort", "consent:consentRequired", "projectType:projectTypeRequired"]),
    );
  });

  it("accepts international phone formats", () => {
    for (const phone of ["847-809-9721", "+1 (847) 809 9721", "+86 138 0013 8000"]) {
      expect(errorKeys({ ...valid, phone })).toEqual([]);
    }
  });

  it("rejects overly long messages", () => {
    expect(errorKeys({ ...valid, message: "x".repeat(4001) })).toContain("message:messageLong");
  });

  it("rejects a filled honeypot", () => {
    expect(contactSchema.safeParse({ ...valid, website: "spam.example" }).success).toBe(false);
  });

  it("rejects unknown enum values", () => {
    expect(contactSchema.safeParse({ ...valid, budget: "a-million" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, services: ["hacking"] }).success).toBe(false);
  });
});
