import { AppError } from '../app-error';

describe('AppError', () => {
  describe('constructor', () => {
    it('should create an error with message and default code 500', () => {
      // Arrange
      const message = 'Test error message';

      // Act
      const error = new AppError(message);

      // Assert
      expect(error).toBeInstanceOf(Error);
      expect(error).toBeInstanceOf(AppError);
      expect(error.message).toBe(message);
      expect(error.code).toBe(500);
      expect(error.name).toBe('Error');
    });

    it('should create an error with custom message and code', () => {
      // Arrange
      const message = 'Custom error message';
      const code = 404;

      // Act
      const error = new AppError(message, code);

      // Assert
      expect(error.message).toBe(message);
      expect(error.code).toBe(code);
    });

    it('should create an error with zero code', () => {
      // Arrange
      const message = 'Error with zero code';
      const code = 0;

      // Act
      const error = new AppError(message, code);

      // Assert
      expect(error.message).toBe(message);
      expect(error.code).toBe(0);
    });
  });

  describe('inheritance', () => {
    it('should inherit from Error class', () => {
      // Arrange & Act
      const error = new AppError('Test message');

      // Assert
      expect(error instanceof Error).toBe(true);
      expect(error instanceof AppError).toBe(true);
    });

    it('should have proper stack trace', () => {
      // Arrange & Act
      const error = new AppError('Test message');

      // Assert
      expect(error.stack).toBeDefined();
      expect(typeof error.stack).toBe('string');
      expect(error.stack).toContain('AppError');
    });

    it('should be throwable and catchable', () => {
      // Arrange
      const message = 'Throwable error';
      const code = 400;

      // Act & Assert
      expect(() => {
        throw new AppError(message, code);
      }).toThrow(AppError);

      expect(() => {
        throw new AppError(message, code);
      }).toThrow(message);

      try {
        throw new AppError(message, code);
      } catch (error) {
        expect(error).toBeInstanceOf(AppError);
        expect((error as AppError).message).toBe(message);
        expect((error as AppError).code).toBe(code);
      }
    });
  });

  describe('common HTTP error codes', () => {
    it('should work with 400 Bad Request', () => {
      // Arrange & Act
      const error = new AppError('Bad Request', 400);

      // Assert
      expect(error.code).toBe(400);
      expect(error.message).toBe('Bad Request');
    });

    it('should work with 401 Unauthorized', () => {
      // Arrange & Act
      const error = new AppError('Unauthorized', 401);

      // Assert
      expect(error.code).toBe(401);
      expect(error.message).toBe('Unauthorized');
    });

    it('should work with 403 Forbidden', () => {
      // Arrange & Act
      const error = new AppError('Forbidden', 403);

      // Assert
      expect(error.code).toBe(403);
      expect(error.message).toBe('Forbidden');
    });

    it('should work with 404 Not Found', () => {
      // Arrange & Act
      const error = new AppError('Not Found', 404);

      // Assert
      expect(error.code).toBe(404);
      expect(error.message).toBe('Not Found');
    });

    it('should work with 500 Internal Server Error (default)', () => {
      // Arrange & Act
      const error = new AppError('Internal Server Error');

      // Assert
      expect(error.code).toBe(500);
      expect(error.message).toBe('Internal Server Error');
    });
  });
});
