import { NextResponse } from 'next/server';
export async function POST() { return NextResponse.json({ error: 'Customer accounts are not yet available. Please use guest checkout.' }, { status: 503 }); }
