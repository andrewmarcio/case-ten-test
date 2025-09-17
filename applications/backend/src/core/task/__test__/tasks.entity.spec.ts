import { Task } from '../tasks.entity';
import { TaskStatuses } from '../tasks.enum';
import { EntityWithId } from '../../entities/base.entity';

describe('Task', () => {
  let task: Task;

  beforeEach(() => {
    task = new Task();
  });

  describe('constructor', () => {
    it('should create a task instance', () => {
      // Assert
      expect(task).toBeDefined();
      expect(task).toBeInstanceOf(Task);
      expect(task).toBeInstanceOf(EntityWithId);
    });

    it('should inherit id property from EntityWithId', () => {
      // Assert
      expect(task).toHaveProperty('id');
    });

    it('should have all required properties', () => {
      // Assert
      expect(task).toHaveProperty('title');
      expect(task).toHaveProperty('description');
      expect(task).toHaveProperty('status');
      expect(task).toHaveProperty('index');
    });
  });

  describe('properties', () => {
    it('should allow setting and getting id property', () => {
      // Arrange
      const id = 'task-123';

      // Act
      task.id = id;

      // Assert
      expect(task.id).toBe(id);
      expect(typeof task.id).toBe('string');
    });

    it('should allow setting and getting title property', () => {
      // Arrange
      const title = 'Test Task Title';

      // Act
      task.title = title;

      // Assert
      expect(task.title).toBe(title);
    });

    it('should allow setting and getting description property', () => {
      // Arrange
      const description = 'This is a test task description';

      // Act
      task.description = description;

      // Assert
      expect(task.description).toBe(description);
    });

    it('should allow setting and getting status property', () => {
      // Arrange
      const status = TaskStatuses.ACTIVE;

      // Act
      task.status = status;

      // Assert
      expect(task.status).toBe(status);
      expect(task.status).toBe(TaskStatuses.ACTIVE);
    });

    it('should allow setting and getting index property', () => {
      // Arrange
      const index = 5;

      // Act
      task.index = index;

      // Assert
      expect(task.index).toBe(index);
      expect(typeof task.index).toBe('number');
    });
  });

  describe('status enumeration', () => {
    it('should accept CREATED status', () => {
      // Act
      task.status = TaskStatuses.CREATED;

      // Assert
      expect(task.status).toBe(TaskStatuses.CREATED);
      expect(task.status).toBe('created');
    });

    it('should accept ACTIVE status', () => {
      // Act
      task.status = TaskStatuses.ACTIVE;

      // Assert
      expect(task.status).toBe(TaskStatuses.ACTIVE);
      expect(task.status).toBe('active');
    });

    it('should accept FINISHED status', () => {
      // Act
      task.status = TaskStatuses.FINISHED;

      // Assert
      expect(task.status).toBe(TaskStatuses.FINISHED);
      expect(task.status).toBe('finished');
    });
  });

  describe('complete task object', () => {
    it('should create a complete task with all properties', () => {
      // Arrange
      const taskData = {
        id: 'task-456',
        title: 'Complete Task',
        description: 'A complete task for testing',
        status: TaskStatuses.ACTIVE,
        index: 2,
      };

      // Act
      task.id = taskData.id;
      task.title = taskData.title;
      task.description = taskData.description;
      task.status = taskData.status;
      task.index = taskData.index;

      // Assert
      expect(task.id).toBe(taskData.id);
      expect(task.title).toBe(taskData.title);
      expect(task.description).toBe(taskData.description);
      expect(task.status).toBe(taskData.status);
      expect(task.index).toBe(taskData.index);
    });

    it('should be serializable to JSON', () => {
      // Arrange
      task.id = 'task-789';
      task.title = 'JSON Task';
      task.description = 'Task for JSON testing';
      task.status = TaskStatuses.FINISHED;
      task.index = 1;

      // Act
      const json = JSON.stringify(task);
      const parsed = JSON.parse(json) as Task;

      // Assert
      expect(json).toBeDefined();
      expect(parsed.id).toBe(task.id);
      expect(parsed.title).toBe(task.title);
      expect(parsed.description).toBe(task.description);
      expect(parsed.status).toBe(task.status);
      expect(parsed.index).toBe(task.index);
    });
  });
});
