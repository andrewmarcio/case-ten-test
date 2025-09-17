import { TaskService } from '@core/task/task.service';
import { Task } from '@core/task/tasks.entity';
import { TaskInMemoryRepositry } from '@infrastructure/repositories/in-memory/task.repository';
import { TaskRepository } from '@infrastructure/repositories/interfaces';
import { Module } from '@nestjs/common';
import { TasksControlller } from '@presentation/http/controllers/tasks.controller';

@Module({
  imports: [],
  controllers: [TasksControlller],
  providers: [
    TaskService,
    {
      provide: TaskRepository,
      useFactory: () => {
        const dataBase: Task[] = [];
        return new TaskInMemoryRepositry(dataBase);
      },
    },
  ],
})
export class TaskModule {}
