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
    index: 0,
  } as Task;

  const mockTasks: Task[] = [
    mockTask,
    {
      id: '2',
      title: 'Test Task 2',
      status: TaskStatuses.ACTIVE,
      description: 'Test description 2',
      index: 1,
    } as Task,
  ];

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

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('should return all tasks', async () => {
      // Arrange
      mockedTaskRepository.findAll.mockResolvedValue(mockTasks);

      // Act
      const result = await service.findAll();

      // Assert
      expect(mockedTaskRepository.findAll).toHaveBeenCalledTimes(1);
      expect(result).toEqual(mockTasks);
    });
  });

  describe('findOne', () => {
    it('should return a task when it exists', async () => {
      // Arrange
      const filters = { id: '1' };
      mockedTaskRepository.findOne.mockResolvedValue(mockTask);

      // Act
      const result = await service.findOne(filters);

      // Assert
      expect(mockedTaskRepository.findOne).toHaveBeenCalledWith(filters);
      expect(result).toEqual(mockTask);
    });

    it('should throw NotFoundException when task does not exist', async () => {
      // Arrange
      const filters = { id: 'non-existent' };
      mockedTaskRepository.findOne.mockResolvedValue(undefined);

      // Act & Assert
      await expect(service.findOne(filters)).rejects.toThrow(NotFoundException);
      await expect(service.findOne(filters)).rejects.toThrow('Task not found');
      expect(mockedTaskRepository.findOne).toHaveBeenCalledWith(filters);
    });
  });

  describe('findByStatus', () => {
    it('should return tasks filtered by status', async () => {
      // Arrange
      const status = TaskStatuses.ACTIVE;
      const activeTasks = [mockTasks[1]];
      mockedTaskRepository.findByStatus.mockResolvedValue(activeTasks);

      // Act
      const result = await service.findByStatus(status);

      // Assert
      expect(mockedTaskRepository.findByStatus).toHaveBeenCalledWith(status);
      expect(result).toEqual(activeTasks);
    });
  });

  describe('create', () => {
    it('should create a new task', async () => {
      // Arrange
      const taskData = {
        title: 'New Task',
        description: 'New Description',
      };
      const createdTask = {
        ...taskData,
        id: '3',
        status: TaskStatuses.CREATED,
        index: 0,
      } as Task;
      mockedTaskRepository.store.mockResolvedValue(createdTask);

      // Act
      const result = await service.create(taskData);

      // Assert
      expect(mockedTaskRepository.store).toHaveBeenCalledWith(taskData);
      expect(result).toEqual(createdTask);
    });
  });

  describe('update', () => {
    it('should update an existing task', async () => {
      // Arrange
      const taskId = '1';
      const updateData = { title: 'Updated Title' };
      const updatedTask = { ...mockTask, ...updateData };

      mockedTaskRepository.findOne.mockResolvedValue(mockTask);
      mockedTaskRepository.update.mockResolvedValue(updatedTask);

      // Act
      const result = await service.update(taskId, updateData);

      // Assert
      expect(mockedTaskRepository.findOne).toHaveBeenCalledWith({ id: taskId });
      expect(mockedTaskRepository.update).toHaveBeenCalledWith(taskId, {
        ...mockTask,
        ...updateData,
      });
      expect(result).toEqual(updatedTask);
    });

    it('should throw NotFoundException when task to update does not exist', async () => {
      // Arrange
      const taskId = 'non-existent';
      const updateData = { title: 'Updated Title' };
      mockedTaskRepository.findOne.mockResolvedValue(undefined);

      // Act & Assert
      await expect(service.update(taskId, updateData)).rejects.toThrow(
        NotFoundException,
      );
      expect(mockedTaskRepository.findOne).toHaveBeenCalledWith({ id: taskId });
      expect(mockedTaskRepository.update).not.toHaveBeenCalled();
    });
  });

  describe('updateByStatus', () => {
    it('should update multiple tasks by status', async () => {
      // Arrange
      const status = TaskStatuses.ACTIVE;
      const tasksToUpdate = [mockTask];
      const updatedTasks = [{ ...mockTask, status }];

      mockedTaskRepository.updateMany.mockResolvedValue(updatedTasks);

      // Act
      const result = await service.updateByStatus(status, tasksToUpdate);

      // Assert
      expect(mockedTaskRepository.updateMany).toHaveBeenCalledWith({
        items: tasksToUpdate,
        $set: { status },
      });
      expect(result).toEqual(updatedTasks);
    });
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
