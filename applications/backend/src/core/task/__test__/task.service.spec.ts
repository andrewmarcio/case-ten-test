/* eslint-disable @typescript-eslint/unbound-method */
import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { TaskService } from '../task.service';
import { TaskRepository } from '@infrastructure/repositories/interfaces';
import { TaskStatuses } from '../tasks.enum';
import { Task } from '../tasks.entity';

describe('TaskService', () => {
  let service: TaskService;
  let mockedTaskRepository: jest.Mocked<TaskRepository>;

  const mockTask: Task = {
    id: '1',
    title: 'Test Task',
    status: TaskStatuses.CREATED,
    description: 'Test description',
  } as Task;

  beforeEach(async () => {
    const mockRepository = {
      findOne: jest.fn(),
      update: jest.fn(),
      findAll: jest.fn(),
      findByStatus: jest.fn(),
      store: jest.fn(),
      updateMany: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TaskService,
        {
          provide: TaskRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<TaskService>(TaskService);
    mockedTaskRepository = module.get(TaskRepository);
  });

  describe('done', () => {
    it('should update task status to FINISHED when task exists', async () => {
      // Arrange
      const taskId = '1';
      const expectedUpdatedTask: Task = {
        ...mockTask,
        status: TaskStatuses.FINISHED,
      };

      mockedTaskRepository.findOne.mockResolvedValue(mockTask);
      mockedTaskRepository.update.mockResolvedValue(expectedUpdatedTask);

      // Act
      const result = await service.done(taskId);

      // Assert
      expect(mockedTaskRepository.findOne).toHaveBeenCalledWith({ id: taskId });
      expect(mockedTaskRepository.update).toHaveBeenCalledWith(
        taskId,
        expectedUpdatedTask,
      );
      expect(result).toEqual(expectedUpdatedTask);
      expect(result.status).toBe(TaskStatuses.FINISHED);
    });

    it('should throw NotFoundException when task does not exist', async () => {
      // Arrange
      const taskId = 'non-existent-id';
      mockedTaskRepository.findOne.mockResolvedValue(undefined);

      // Act & Assert
      await expect(service.done(taskId)).rejects.toThrow(NotFoundException);
      await expect(service.done(taskId)).rejects.toThrow('Task not found');

      expect(mockedTaskRepository.findOne).toHaveBeenCalledWith({ id: taskId });
      expect(mockedTaskRepository.update).not.toHaveBeenCalled();
    });
  });
});
