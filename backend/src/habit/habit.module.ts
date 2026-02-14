import { Module } from '@nestjs/common';
import { HabitService } from './habit.service.js';
import { HabitController } from './habit.controller.js';

@Module({
  controllers: [HabitController],
  providers: [HabitService],
})
export class HabitModule {}
