import { AppError } from '@core/erros/app-error';
import { StoreTaskDTO } from '@core/task/dto/store-task.dto';
import { UpdateTaskDTO } from '@core/task/dto/update-task.dto';
import { TaskService } from '@core/task/task.service';
import { Task } from '@core/task/tasks.entity';
import { TaskStatuses } from '@core/task/tasks.enum';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';

@Controller('tasks')
export class TasksControlller {
  constructor(private service: TaskService) {}

  @Get()
  async tasks() {
    return await this.service.findAll();
  }

  @Get('/by-status/:status')
  async getByStatus(@Param('status') status: TaskStatuses) {
    try {
      if (!status) throw new Error('Param status is required!');
      return await this.service.findByStatus(status);
    } catch (error) {
      const handledError = new AppError((error as Error).message, 500);
      return new HttpException(handledError.message, handledError.code);
    }
  }

  @Get('/:id')
  async task(
    @Param('id') id: string,
    @Query() params: Record<string, unknown>,
  ) {
    try {
      return await this.service.findOne({
        ...params,
        id,
      });
    } catch (error) {
      const handledError = new AppError((error as Error).message, 500);
      return new HttpException(handledError.message, handledError.code);
    }
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body('task') data: StoreTaskDTO) {
    return await this.service.create(data);
  }

  @Put('/:id')
  async update(
    @Param('id') id: string,
    @Body('task') data: Partial<UpdateTaskDTO>,
  ) {
    console.log({ id, data });
    return await this.service.update(id, data);
  }

  @Patch('/:id/done')
  async done(@Param('id') id: string) {
    return await this.service.done(id);
  }

  @Patch('by-status-list/:status')
  async updateByStatus(
    @Param('status') status: TaskStatuses,
    @Body('list') list: Task[],
  ) {
    return await this.service.updateByStatus(status, list || []);
  }
}
