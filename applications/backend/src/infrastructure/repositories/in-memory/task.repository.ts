import { Task } from '@core/task/tasks.entity';
import { InMemoryRepository } from './in-memory.repository';
import { TaskStatuses } from '@core/task/tasks.enum';
import { TaskRepository } from '../interfaces';

export class TaskInMemoryRepositry
  extends InMemoryRepository<Task>
  implements TaskRepository
{
  findByStatus(status: TaskStatuses): Promise<Task[]> {
    return new Promise((resolve) => {
      resolve(this.data.filter((item) => item.status === status));
    });
  }

  async store(data: Task): Promise<Task> {
    const index = this.data.filter(
      (item) =>
        item.status === data.status || item.status === TaskStatuses.CREATED,
    ).length;

    return await super.store({
      ...data,
      status: data?.status || TaskStatuses.CREATED,
      index,
    });
  }

  async updateMany(options: Record<string, any>): Promise<Task[]> {
    return new Promise((resolve) => {
      const updatedList: Task[] = [];
      let currentIndex: number = 0;
      for (const task of options.items as Task[]) {
        const taskIndex = this.data.findIndex((item) => item.id === task.id);

        if (taskIndex === -1) continue;

        const updatedItem = {
          ...this.data[taskIndex],
          ...options.$set,
          index: currentIndex,
        } as Task;

        this.data.splice(taskIndex, 1, updatedItem);

        updatedList.push(updatedItem);
        currentIndex++;
      }

      resolve(updatedList);
    });
  }
}
