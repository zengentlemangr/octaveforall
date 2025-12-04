import { NextRequest, NextResponse } from 'next/server';
import { COOKIE_NAME } from "../../../../../shared/const";

export async function POST(request: NextRequest) {
  const res = NextResponse.json({ success: true });

  // Clear the session cookie
  res.cookies.set(COOKIE_NAME, '', {
    maxAge: -1,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'none',
    httpOnly: true,
    path: '/',
  });

  return res;
}