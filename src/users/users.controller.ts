import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  Headers,
  NotFoundException,
} from '@nestjs/common';
// import { UsersService } from './users.service';

type User = {
  id: number;
  username: string;
  email: string;
  status: string;
};
import { CreateUserDto } from './dto/create-user.dto';

@Controller('users')
export class UsersController {
  // Tableau en mémoire pour stocker les utilisateurs
  private users: User[] = [
    { id: 1, username: 'Mohamed', email: 'mohamed@esprit.tn', status: 'active' },
    { id: 2, username: 'Sarra', email: 'sarra@esprit.tn', status: 'inactive' },
    { id: 3, username: 'Ali', email: 'ali@esprit.tn', status: 'inactive' },
    { id: 4, username: 'Eya', email: 'eya@esprit.tn', status: 'active' },
  ];

  //  GET /users?status=active
  @Get()
  getAll(@Query('status') status?: string) {
    if (status) return this.users.filter((u) => u.status === status);
    return this.users;
  }

  // GET /users/active/:status -> explicit route to avoid being captured by the dynamic :id route
  @Get('active/:status')
  getActive(@Param('status') status: string) {
    return this.users.filter((u) => u.status === status);
  }

  // GET /users/:id
  @Get(':id')
  getById(@Param('id') id: string) {
    const user = this.users.find((u) => u.id === Number(id));
    if (!user) throw new NotFoundException(`User with id ${id} not found`);
    return user;
  }

  //  POST /users
  @Post()
  create(@Body() dto: CreateUserDto, @Headers('authorization') authorization?: string) {
    const nextId = Math.max(...this.users.map((u) => u.id), 0) + 1;
    const newUser: User = {
      id: nextId,
      username: dto.username,
      email: dto.email,
      status: dto.status || 'active',
    };
    this.users.push(newUser);
    return newUser;
  }

  // PUT /users/:id
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: CreateUserDto) {
    const idx = this.users.findIndex((u) => u.id === Number(id));
    if (idx === -1) throw new NotFoundException(`User with id ${id} not found`);
    this.users[idx] = { ...this.users[idx], username: dto.username, email: dto.email, status: dto.status };
    return this.users[idx];
  }

  //  DELETE /users/:id
  @Delete(':id')
  remove(@Param('id') id: string) {
    const idx = this.users.findIndex((u) => u.id === Number(id));
    if (idx === -1) throw new NotFoundException(`User with id ${id} not found`);
    this.users.splice(idx, 1);
    return { deleted: true };
  }
}
