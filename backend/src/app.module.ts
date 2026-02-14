import { Module } from '@nestjs/common';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import {ConfigModule} from "@nestjs/config";
import { HabitModule } from './habit/habit.module.js';

@Module({
  imports: [
    PrismaModule,
    ConfigModule.forRoot({
      isGlobal: true, // Делаем доступным везде
      envFilePath: '.env', // Путь к .env файлу
    }),
    HabitModule,
  ],
  providers: [AppService],
})
export class AppModule {}
