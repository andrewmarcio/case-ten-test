import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { TaskStatuses } from '../tasks.enum';
import { StoreTaskDTO } from './store-task.dto';
import { PartialType } from '@nestjs/mapped-types';

export class UpdateTaskDTO extends PartialType(StoreTaskDTO) {
  @IsString()
  @IsNotEmpty()
  @IsEnum(TaskStatuses)
  status: TaskStatuses;
}
