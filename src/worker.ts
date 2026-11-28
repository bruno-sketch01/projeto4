import 'reflect-metadata';
import 'dotenv/config';

import { createClient } from 'redis';
import { container } from './container/container';
import { NotificationService } from './services/NotificationService';
import { Order } from './domain/Order';

async function main() {
  const redis = createClient({
    url: process.env.REDIS_URL,
  });

  redis.on('error', console.error);

  await redis.connect();

  const notification = container.get(NotificationService);

  console.log('Worker aguardando pedidos...');

  while (true) {
    const message = await redis.brPop('orders', 0);

    if (!message) continue;

    const order = JSON.parse(message.element) as Order;

    const emailPreview = await notification.orderConfirmed(order);

    console.log(`Email do pedido #${order.id} enviado: ${emailPreview}`);
  }
}

main().catch(console.error);
