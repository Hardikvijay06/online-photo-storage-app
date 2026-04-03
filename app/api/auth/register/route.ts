import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { addUser, findUserByUsername } from '@/lib/db';
import { login } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json({ error: 'Username and password are required' }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 });
    }

    const existingUser = await findUserByUsername(username);
    if (existingUser) {
      return NextResponse.json({ error: 'Username already exists' }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const userId = Math.random().toString(36).substring(2, 11);

    const newUser = {
      id: userId,
      username,
      passwordHash,
      createdAt: new Date().toISOString(),
      storageUsed: 0,
    };

    await addUser(newUser);

    // Create session
    await login({ id: userId, username });

    return NextResponse.json({ message: 'User registered successfully', user: { id: userId, username } });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json({ error: 'Internal server error during registration' }, { status: 500 });
  }
}
