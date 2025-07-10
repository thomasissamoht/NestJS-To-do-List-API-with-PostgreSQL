import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Todo } from './todo.entity';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo)
    private todosRepository: Repository<Todo>,
  ) {}

  create(todo: Partial<Todo>): Promise<Todo> {
    const newTodo = this.todosRepository.create(todo);
    return this.todosRepository.save(newTodo);
  }

  findAll(): Promise<Todo[]> {
    return this.todosRepository.find();
  }

  findOne(id: number): Promise<Todo> {
    return this.todosRepository.findOneBy({ id });
  }

  async update(id: number, updateData: UpdateTodoDto): Promise<Todo> {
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
