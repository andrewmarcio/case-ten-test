import { TaskStatuses } from '@core/task/tasks.enum';
import { EntityWithId } from '../entities/base.entity';

export class Task extends EntityWithId<string> {
  title: string;
  description: string;
  status: TaskStatuses;
  index: number;
}
