// prisma/prisma.module.ts
import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

@Global() // Делаем модуль глобальным, чтобы PrismaService был доступен везде
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}