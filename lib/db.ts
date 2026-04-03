import fs from 'fs/promises';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'users.json');

export interface User {
  id: string;
  username: string;
  passwordHash: string;
  createdAt: string;
  profile?: {
    displayName?: string;
    avatar?: string;
  };
  storageUsed: number; // in bytes
}

export async function getUsers(): Promise<User[]> {
  try {
    const data = await fs.readFile(DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // If the file doesn't exist, return an empty array
    return [];
  }
}

export async function saveUsers(users: User[]): Promise<void> {
  await fs.writeFile(DB_PATH, JSON.stringify(users, null, 2), 'utf-8');
}

export async function findUserByUsername(username: string): Promise<User | undefined> {
  const users = await getUsers();
  return users.find(u => u.username === username);
}

export async function findUserById(id: string): Promise<User | undefined> {
  const users = await getUsers();
  return users.find(u => u.id === id);
}

export async function addUser(user: User): Promise<void> {
  const users = await getUsers();
  users.push(user);
  await saveUsers(users);
}

export async function updateUser(id: string, updates: Partial<User>): Promise<void> {
  const users = await getUsers();
  const index = users.findIndex(u => u.id === id);
  if (index !== -1) {
    users[index] = { ...users[index], ...updates };
    await saveUsers(users);
  }
}

export async function deleteUser(id: string): Promise<void> {
  const users = await getUsers();
  const filteredUsers = users.filter(u => u.id !== id);
  await saveUsers(filteredUsers);
}
