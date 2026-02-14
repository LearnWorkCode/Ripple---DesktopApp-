import { Body, Controller, Get, Patch, Post, Query } from '@nestjs/common';
import { HabitService } from './habit.service.js';
import { createHabitDTO } from './dto/habit.dto.js';

@Controller('habit')
export class HabitController {
  constructor(private readonly habitService: HabitService) {}

  @Get()
  async getHabits() {
    return this.habitService.getAllHabits();
  }

  @Get(':id')
  async getById() {

  }

  @Post('add')
  async createHabit(@Body() dto: createHabitDTO) {
    return this.habitService.createHabit(dto)
  }

  @Patch('addTarget')
  async addTarget(@Query() {id}: { id: string }) {
    await this.habitService.addTargetHabit(id)
  }
}
