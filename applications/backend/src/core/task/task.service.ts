import { TaskRepository } from '@infrastructure/repositories/interfaces';
import { Injectable, NotFoundException } from '@nestjs/common';
import { TaskStatuses } from './tasks.enum';
import { Task } from './tasks.entity';

@Injectable()
export class TaskService {
  constructor(private repository: TaskRepository) {}

  async findAll() {
    return await this.repository.findAll();
  }

  async findOne(filters: Record<string, any>) {
    const task = await this.repository.findOne(filters);

    if (!task) throw new NotFoundException('Task not found');

    return task;
  }

  async findByStatus(status: TaskStatuses) {
    return await this.repository.findByStatus(status);
  }

  async create(data: any) {
    return this.repository.store(data);
  }

  async updateByStatus(status: TaskStatuses, data: Task[]) {
    return await this.repository.updateMany({
      items: data,
      $set: { status },
    });
  }

  async update(id: string, data: Partial<any>) {
    const task = await this.findOne({ id });
    if (!task) throw new NotFoundException('Task not found');
    return await this.repository.update(id, { ...task, ...data });
  }

  async done(id: string) {
    const task = await this.findOne({ id });
    if (!task) throw new NotFoundException('Task not found');
    task.status = TaskStatuses.FINISHED;
    return await this.repository.update(id, task);
  }
}
