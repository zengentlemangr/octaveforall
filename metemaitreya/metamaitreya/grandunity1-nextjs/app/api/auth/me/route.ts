import { NextRequest, NextResponse } from 'next/server';
import { getUserByOpenId } from "../../db/route";
import { COOKIE_NAME } from "../../../../../shared/const";

function getUserFromCookie(cookies: any) {
  const sessionCookie = cookies.get(COOKIE_NAME);
  if (!sessionCookie) return null;

  try {
    return JSON.parse(sessionCookie.value);
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const cookies = request.cookies;
  const user = getUserFromCookie(cookies);

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  // Verify user exists in database
  const dbUser = await getUserByOpenId(user.openId);
  if (!dbUser) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  return NextResponse.json(dbUser);
}