import { NextRequest, NextResponse } from 'next/server';
import { getOAuthAuthorizationUrl, exchangeCodeForToken, getUserInfoFromProvider, handleOAuthCallback } from "../../../../server/_core/oauth";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const state = searchParams.get('state');

  if (!code || !state) {
    return NextResponse.json({ error: 'Code and state are required' }, { status: 400 });
  }

  // Handle callback using existing SDK
  try {
    const tokenResponse = await exchangeCodeForToken(code, state);

    // For now, just redirect to home - the actual auth logic is handled by the SDK
    return NextResponse.redirect('/');
  } catch (error) {
    console.error('OAuth callback failed:', error);
    return NextResponse.redirect('/auth/error');
  }
}