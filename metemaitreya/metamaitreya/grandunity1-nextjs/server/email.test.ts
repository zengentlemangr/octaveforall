import { describe, expect, it } from "vitest";
import { verifySmtpConnection, sendContactNotification, sendConfirmationEmail } from "./email";

describe("SMTP Email Service", () => {
  it("should verify SMTP connection with provided credentials", async () => {
    const isConnected = await verifySmtpConnection();
    expect(isConnected).toBe(true);
  }, 15000); // 15 second timeout for network operations

  it("should send contact notification email", async () => {
    const testData = {
      name: "Test User",
      email: "test@example.com",
      message: "This is a test message from vitest",
    };

    await expect(sendContactNotification(testData)).resolves.not.toThrow();
  }, 15000);

  it("should send confirmation email to visitor", async () => {
    const testData = {
      name: "Test User",
      email: "industrialhippie@gmail.com", // Send to same email for testing
    };

    await expect(sendConfirmationEmail(testData)).resolves.not.toThrow();
  }, 15000);
});
