import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/contact/route";

const body = {
  name: "Grace Hopper",
  email: "grace@example.com",
  phone: "",
  company: "Navy",
  projectType: "automation",
  services: ["automation"],
  budget: "unsure",
  timeline: "asap",
  message: "Please automate our intake paperwork and follow-ups.",
  consent: true,
  website: "",
  locale: "en",
};

let ip = 0;
const req = (data: unknown) =>
  new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": `10.0.0.${++ip}` },
    body: typeof data === "string" ? data : JSON.stringify(data),
  });

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("POST /api/contact", () => {
  it("accepts a valid inquiry (dev log fallback when no delivery configured)", async () => {
    vi.spyOn(console, "info").mockImplementation(() => {});
    const res = await POST(req(body));
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ ok: true });
  });

  it("rejects invalid payloads with 422", async () => {
    const res = await POST(req({ ...body, email: "bad" }));
    expect(res.status).toBe(422);
  });

  it("rejects malformed JSON with 400", async () => {
    expect((await POST(req("{nope"))).status).toBe(400);
  });

  it("returns 503 in production when no delivery channel is configured", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await POST(req(body))).status).toBe(503);
  });

  it("delivers via webhook when configured", async () => {
    vi.stubEnv("CONTACT_WEBHOOK_URL", "https://hooks.example.com/lead");
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("ok", { status: 200 }));
    const res = await POST(req(body));
    expect(res.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledWith("https://hooks.example.com/lead", expect.objectContaining({ method: "POST" }));
    const sent = JSON.parse(fetchMock.mock.calls[0][1]!.body as string);
    expect(sent.email).toBe(body.email);
    expect(sent.website).toBeUndefined();
  });

  it("rate-limits bursts from one address", async () => {
    vi.spyOn(console, "info").mockImplementation(() => {});
    const make = () => new Request("http://localhost/api/contact", { method: "POST", headers: { "x-forwarded-for": "10.9.9.9" }, body: JSON.stringify(body) });
    const statuses = [];
    for (let i = 0; i < 7; i++) statuses.push((await POST(make())).status);
    expect(statuses.slice(0, 5).every((s) => s === 200)).toBe(true);
    expect(statuses.at(-1)).toBe(429);
  });
});
