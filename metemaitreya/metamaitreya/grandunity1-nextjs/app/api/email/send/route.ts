import { NextRequest, NextResponse } from 'next/server';
import nodemailer from "nodemailer";

const env = {
  smtpHost: process.env.SMTP_HOST,
  smtpPort: process.env.SMTP_PORT,
  smtpUser: process.env.SMTP_USER,
  smtpPassword: process.env.SMTP_PASSWORD,
};

// Create reusable transporter object using SMTP transport
const transporter = nodemailer.createTransporter({
  host: env.smtpHost,
  port: parseInt(env.smtpPort || "465"),
  secure: true, // SSL
  auth: {
    user: env.smtpUser,
    pass: env.smtpPassword,
  },
});

/**
 * Send contact form notification to business email
 */
export async function sendContactNotification(data: {
  name: string;
  email: string;
  message: string;
}) {
  // Generate subject with name, email, and first 50 chars of message
  const messagePreview = data.message.substring(0, 50).trim();
  const subject = `${data.name} (${data.email}): ${messagePreview}${data.message.length > 50 ? '...' : ''}`;

  const mailOptions = {
    from: env.smtpUser,
    to: env.smtpUser, // Send to same email
    subject: subject,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Message:</strong></p>
      <p>${data.message.replace(/\n/g, "<br>")}</p>
    `,
  };

  await transporter.sendMail(mailOptions);
}

/**
 * Send confirmation email to visitor
 */
export async function sendConfirmationEmail(data: {
  name: string;
  email: string;
}) {
  const mailOptions = {
    from: env.smtpUser,
    to: data.email,
    subject: "Thank you for contacting Metamaitreya",
    html: `
      <h2>Thank you for reaching out!</h2>
      <p>Dear ${data.name},</p>
      <p>We have received your message and will get back to you as soon as possible.</p>
      <p>In the meantime, feel free to explore our divisions and learn more about what we do.</p>
      <br>
      <p>Best regards,</p>
      <p><strong>Metamaitreya Team</strong></p>
      <p><em>Building the Future Through Creativity</em></p>
    `,
  };

  await transporter.sendMail(mailOptions);
}

/**
 * Verify SMTP connection
 */
export async function verifySmtpConnection(): Promise<boolean> {
  try {
    await transporter.verify();
    return true;
  } catch (error) {
    console.error("SMTP verification failed:", error);
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, data } = body;

    if (type === 'contactNotification') {
      await sendContactNotification(data);
      return NextResponse.json({ success: true });
    } else if (type === 'confirmationEmail') {
      await sendConfirmationEmail(data);
      return NextResponse.json({ success: true });
    } else if (type === 'verify') {
      const isVerified = await verifySmtpConnection();
      return NextResponse.json({ verified: isVerified });
    } else {
      return NextResponse.json({ error: 'Unknown email type' }, { status: 400 });
    }
  } catch (error) {
    console.error('Email operation failed:', error);
    return NextResponse.json({ error: 'Email operation failed' }, { status: 500 });
  }
}