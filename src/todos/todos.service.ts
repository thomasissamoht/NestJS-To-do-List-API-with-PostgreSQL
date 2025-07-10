import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Todo } from './todo.entity';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { User } from '../users/user.entity';

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo)
    private todosRepository: Repository<Todo>,
  ) {}

  async create(createTodoDto: CreateTodoDto, userId: number): Promise<Todo> {
    const todo = this.todosRepository.create({ ...createTodoDto, user: { id: userId } as User });
    return this.todosRepository.save(todo);
  }

  findAll(): Promise<Todo[]> {
    return this.todosRepository.find();
  }

  findOne(id: number): Promise<Todo | null> {
    return this.todosRepository.findOneBy({ id });
  }

  async update(id: number, updateData: UpdateTodoDto): Promise<Todo | null> {
    await this.todosRepository.update(id, updateData);
    return this.findOne(id);
  }

  remove(id: number): Promise<void> {
    return this.todosRepository.delete(id).then(() => undefined);
  }

  // User-specific methods
  findAllByUser(userId: number): Promise<Todo[]> {
    return this.todosRepository.find({ where: { user: { id: userId } } });
  }

  async findOneByUser(id: number, userId: number): Promise<Todo> {
    const todo = await this.todosRepository.findOne({ where: { id, user: { id: userId } } });
    if (!todo) throw new NotFoundException('Todo not found');
    return todo;
  }

  async updateByUser(id: number, updateData: UpdateTodoDto, userId: number): Promise<Todo> {
    const todo = await this.findOneByUser(id, userId);
    Object.assign(todo, updateData);
    await this.todosRepository.save(todo);
    return todo;
  }

  async removeByUser(id: number, userId: number): Promise<void> {
    const todo = await this.findOneByUser(id, userId);
    await this.todosRepository.remove(todo);
  }
}
