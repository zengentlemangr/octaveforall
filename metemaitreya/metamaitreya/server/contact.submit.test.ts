import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the database and notification functions
vi.mock("./db", () => ({
  createContactSubmission: vi.fn().mockResolvedValue({ insertId: 1 }),
}));

vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

function createMockContext(): TrpcContext {
  return {
    user: undefined,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("contact.submit", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("successfully submits a contact form", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.submit({
      name: "John Doe",
      email: "john@example.com",
      message: "I'm interested in learning more about your synthesizer modules.",
    });

    expect(result).toEqual({ success: true });
  });

  it("successfully submits with long message", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const longMessage = "This is a very long message that exceeds 50 characters and will be truncated in the email subject line but fully stored in the database.";

    const result = await caller.contact.submit({
      name: "Jane Smith",
      email: "jane@example.com",
      message: longMessage,
    });

    expect(result).toEqual({ success: true });
  });

  it("rejects submission with empty name", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.submit({
        name: "",
        email: "test@example.com",
        message: "Test message",
      })
    ).rejects.toThrow();
  });

  it("rejects submission with invalid email", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.submit({
        name: "Test User",
        email: "invalid-email",
        message: "Test message",
      })
    ).rejects.toThrow();
  });

  it("rejects submission with empty message", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.submit({
        name: "Test User",
        email: "test@example.com",
        message: "",
      })
    ).rejects.toThrow();
  });

  it("rejects submission with name exceeding max length", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const longName = "a".repeat(256);

    await expect(
      caller.contact.submit({
        name: longName,
        email: "test@example.com",
        message: "Test message",
      })
    ).rejects.toThrow();
  });


});
