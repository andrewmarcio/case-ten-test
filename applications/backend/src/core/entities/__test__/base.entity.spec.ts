import { EntityWithId } from '../base.entity';

describe('EntityWithId', () => {
  let entity: EntityWithId<string>;

  beforeEach(() => {
    entity = new EntityWithId<string>();
  });

  describe('constructor', () => {
    it('should create an entity with id property', () => {
      // Assert
      expect(entity).toBeDefined();
      expect(entity).toHaveProperty('id');
    });

    it('should allow setting id value', () => {
      // Arrange
      const id = 'test-id-123';

      // Act
      entity.id = id;

      // Assert
      expect(entity.id).toBe(id);
    });

    it('should work with different id types', () => {
      // Arrange
      const numberEntity = new EntityWithId<number>();
      const stringEntity = new EntityWithId<string>();

      // Act
      numberEntity.id = 42;
      stringEntity.id = 'string-id';

      // Assert
      expect(numberEntity.id).toBe(42);
      expect(stringEntity.id).toBe('string-id');
      expect(typeof numberEntity.id).toBe('number');
      expect(typeof stringEntity.id).toBe('string');
    });
  });

  describe('inheritance', () => {
    class TestEntity extends EntityWithId<string> {
      name: string;

      constructor(id: string, name: string) {
        super();
        this.id = id;
        this.name = name;
      }
    }

    it('should allow classes to extend EntityWithId', () => {
      // Arrange & Act
      const testEntity = new TestEntity('test-id', 'Test Name');

      // Assert
      expect(testEntity).toBeInstanceOf(EntityWithId);
      expect(testEntity).toBeInstanceOf(TestEntity);
      expect(testEntity.id).toBe('test-id');
      expect(testEntity.name).toBe('Test Name');
    });

    it('should maintain type safety for id property', () => {
      // Arrange
      const testEntity = new TestEntity('string-id', 'Test');

      // Act & Assert
      expect(typeof testEntity.id).toBe('string');
      // The following would cause TypeScript compilation error:
      // testEntity.id = 123; // Type error: number is not assignable to string
    });
  });
});
