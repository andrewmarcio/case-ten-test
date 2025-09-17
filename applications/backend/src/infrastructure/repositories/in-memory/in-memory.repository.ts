import { EntityWithId } from '@core/entities/base.entity';
import { GenericRepository } from '../interfaces';

export class InMemoryRepository<T> implements GenericRepository<T> {
  constructor(protected data: T[]) {}

  async findAll(): Promise<T[]> {
    return new Promise<T[]>((resolve) => resolve(this.data));
  }
  async findOne(filters: Record<keyof T, any>): Promise<T | undefined> {
    return new Promise((resolve) => {
      const data = this.data?.find((item) => {
        let itemHash = '';
        const filterHash = Object.entries<any>(filters)
          ?.map(([key, value]) => {
            itemHash += `${key}-${item[key]}`;
            return `${key}-${value}`;
          })
          .join('');

        console.log({ itemHash, filterHash });

        return itemHash === filterHash;
      });
      resolve(data);
    });
  }
  async store(data: T): Promise<T> {
    return new Promise<T>((resolve) => {
      const id = crypto.randomUUID();
      const newData = { ...data, id };
      this.data.push(newData);
      resolve(newData);
    });
  }
  async update(id: string, data: T): Promise<T> {
    const taskIndex = this.data.findIndex(
      (item) =>
        Object.hasOwn(item as EntityWithId<string>, 'id') &&
        (item as EntityWithId<string>).id === id,
    );
    if (taskIndex === -1) throw new Error('Item not found');
    this.data.splice(taskIndex, 1, data);
    return new Promise<T>((resolve) => resolve(data));
  }
}
