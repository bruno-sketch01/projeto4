import { injectable } from 'inversify';
import { createClient } from 'redis';
import { Order } from '../domain/Order';
import { IOrderQueue } from './IOrderQueue';

@injectable()
export class RedisOrderQueue implements IOrderQueue {
  private redis = createClient({
    url: process.env.REDIS_URL,
  });

  private connection?: Promise<void>;

  constructor() {
    this.redis.on('error', console.error);
  }

  async publish(order: Order): Promise<void> {
    if (!this.connection) {
      this.connection = this.redis.connect().then(() => {});
    }

    await this.connection;
    await this.redis.lPush('orders', JSON.stringify(order));
  }
}
