import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

import { PrismaClient } from '../../generated/prisma/client.js';

import { ConfigService } from '@nestjs/config';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{

  constructor(private configService: ConfigService) {

    // Передаем настройки в родительский класс PrismaClient
    super({
      log: ['info', 'query', 'warn', 'error'],
      adapter: new PrismaBetterSqlite3({ url: process.env.DATABASE_URL || '' }),
    });
  }

  // Метод вызывается при инициализации модуля
  async onModuleInit() {
    // Подключаемся к базе данных
    await this.$connect();

    // Настраиваем логирование (опционально)
    this.setupLogging();
  }

  // Метод вызывается при завершении работы приложения
  async onModuleDestroy() {
    // Корректно отключаемся от базы данных
    await this.$disconnect();
  }

  private setupLogging() {
    // Логируем все SQL запросы в разработке
    if (process.env.NODE_ENV === 'development') {
      // Слушаем события запросов
      this.$on(
        'query' as never,
        (event: { query: string; duration: string; params: string }) => {
          console.log('Query:', event.query);
          console.log('Duration:', event.duration, 'ms');
          console.log('Params:', event.params);
        },
      );
    }
  }
}
