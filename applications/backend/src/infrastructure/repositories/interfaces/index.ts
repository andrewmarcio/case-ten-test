import { EntityWithId } from '@core/entities/base.entity';
import { Task } from '@core/task/tasks.entity';
import { TaskStatuses } from '@core/task/tasks.enum';

export abstract class GenericRepository<T = EntityWithId<unknown>> {
  abstract findAll(): Promise<T[]>;
  abstract findOne(filters: T | object): Promise<T | undefined>;
  abstract store(data: unknown): Promise<T>;
  abstract update(id: string, data: unknown): Promise<T>;
}

export interface UpdateManyOptions<T> {
  items: T[];
  $set: Record<string, unknown>;
}

export abstract class TaskRepository extends GenericRepository<Task> {
  abstract findByStatus(status: TaskStatuses): Promise<Task[]>;
  abstract updateMany(options: UpdateManyOptions<Task>): Promise<Task[]>;
}
