import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Habit } from '../../generated/prisma/client.js';
import { createHabitDTO } from './dto/habit.dto.js';

@Injectable()
export class HabitService {
  constructor(private readonly prisma: PrismaService) {}

  async getAllHabits() {
    return this.prisma.habit.findMany({
      where: {
        isActive: true,
      },
    });
  }

  async getHabit(id: string) {
    return this.prisma.habit.findFirst({
      where: {
        id,
      },
    });
  }

  async createHabit(dto: createHabitDTO) {
    console.log('DTO received:', JSON.stringify(dto, null, 2));
    console.log('Prisma schema models:', Object.keys(this.prisma));

    try {
      return await this.prisma.habit.create({
        data: { ...dto },
      });
    } catch (error) {
      console.error('Full error:', error);
      throw error;
    }
  };

  async addTargetHabit(id: string) {
    try {
      return await this.prisma.habit.update({
        where: {
          id,
        },
        data: {
          target: {
            increment: 1,
          },
        },
      });
    } catch (error) {
      console.error('Add error: ', error);
      throw error;
    }
  }
}
