import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { email, password, name } = await request.json();

  if (!email || !password || !name) {
    return NextResponse.json({ error: 'Email, password, and name are required' }, { status: 400 });
  }

  if (password.length < 6) {
    return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 });
  }

  // Mock registration — replace with real service before launch
  const user = {
    id: `user_${Buffer.from(email).toString('base64').slice(0, 12)}`,
    email,
    name,
    createdAt: new Date().toISOString(),
  };

  const token = `mock_token_${Date.now()}_${Math.random().toString(36).slice(2)}`;

  return NextResponse.json({ user, token, message: 'Mock registration — replace with real service before launch' });
}
