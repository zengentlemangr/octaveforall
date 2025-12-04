import { NextRequest, NextResponse } from 'next/server';
// This would need to be adapted from the tRPC router logic
// For now, we'll reference the existing contact submission logic

export async function POST(request: NextRequest) {
  // This should handle tRPC procedure calls for contact
  // For simplicity, redirecting to the existing contact submit endpoint
  const body = await request.json();

  if (body.method === 'submit') {
    // Forward to contact submit
    const response = await fetch(`${request.nextUrl.origin}/api/email/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body.params),
    });

    const result = await response.json();
    return NextResponse.json(result);
  }

  return NextResponse.json({ error: 'Unknown procedure' }, { status: 400 });
}