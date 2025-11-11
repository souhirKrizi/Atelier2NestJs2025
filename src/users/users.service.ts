import { Injectable } from '@nestjs/common';

export type User = {
  id: number;
  username: string;
  email: string;
  status: string;
};

@Injectable()
export class UsersService {
  private users: User[] = [
    { id: 1, username: 'Mohamed', email: 'mohamed@esprit.tn', status: 'active' },
    { id: 2, username: 'Sarra', email: 'sarra@esprit.tn', status: 'inactive' },
    { id: 3, username: 'Ali', email: 'ali@esprit.tn', status: 'inactive' },
    { id: 4, username: 'Eya', email: 'eya@esprit.tn', status: 'active' },
  ];

  findAll(status?: string): User[] {
    if (status) return this.users.filter((u) => u.status === status);
    return this.users;
  }

  findOne(id: number): User | undefined {
    return this.users.find((u) => u.id === id);
  }

  create(data: { username: string; email: string }, _authorizationHeader?: string): User {
    const nextId = Math.max(...this.users.map((u) => u.id), 0) + 1;
    const newUser: User = {
      id: nextId,
      username: data.username,
      email: data.email,
      status: 'active',
    };
    this.users.push(newUser);
    return newUser;
  }

  update(id: number, data: { username: string; email: string }): User | null {
    const idx = this.users.findIndex((u) => u.id === id);
    if (idx === -1) return null;
    this.users[idx] = { ...this.users[idx], username: data.username, email: data.email };
    return this.users[idx];
  }

  remove(id: number): boolean {
    const idx = this.users.findIndex((u) => u.id === id);
    if (idx === -1) return false;
    this.users.splice(idx, 1);
    return true;
  }

  findByStatus(status: string): User[] {
    return this.users.filter((u) => u.status === status);
  }
}
