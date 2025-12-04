import { NextRequest, NextResponse } from 'next/server';
import { z } from "zod";
import { createContactSubmission } from "../../db/route";
import { sendContactNotification, sendConfirmationEmail } from "../send/route";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validationSchema = z.object({
      name: z.string().min(1, "Name is required").max(255),
      email: z.string().email("Invalid email address").max(320),
      message: z.string().min(1, "Message is required"),
    });

    const input = validationSchema.parse(body);

    // Generate subject from name, email, and first chars of message
    const messagePreview = input.message.substring(0, 50).trim();
    const generatedSubject = `${input.name} (${input.email}): ${messagePreview}${input.message.length > 50 ? '...' : ''}`;

    // Save to database
    await createContactSubmission({
      name: input.name,
      email: input.email,
      subject: generatedSubject,
      message: input.message,
    });

    // Send email notification to business
    await sendContactNotification({
      name: input.name,
      email: input.email,
      message: input.message,
    });

    // Send confirmation email to visitor
    await sendConfirmationEmail({
      name: input.name,
      email: input.email,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact submission failed:', error);
    return NextResponse.json({ error: 'Contact submission failed' }, { status: 500 });
  }
}