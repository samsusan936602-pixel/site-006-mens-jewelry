import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { email, password } = await request.json();

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
  }

  // Mock auth — replace with real authentication service before launch
  // Accept any email + password >= 6 chars for demo
  if (password.length < 6) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }

  const user = {
    id: `user_${Buffer.from(email).toString('base64').slice(0, 12)}`,
    email,
    name: email.split('@')[0].replace(/[^a-zA-Z]/g, ' ').replace(/\b\w/g, (c: string) => c.toUpperCase()),
    createdAt: new Date().toISOString(),
  };

  const token = `mock_token_${Date.now()}_${Math.random().toString(36).slice(2)}`;

  return NextResponse.json({ user, token, message: 'Mock auth — replace with real service before launch' });
}
