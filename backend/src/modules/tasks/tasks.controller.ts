import {
  Controller,
  Get,
  Post,
  Delete,
  Patch,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Task } from './entities/task.entity';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  async getTasks(
    @CurrentUser() user: { id: string },
    @Query('date') date?: string,
  ) {
    return this.tasksService.findAll(user.id, date);
  }

  @Post()
  async createTask(
    @CurrentUser() user: { id: string },
    @Body() taskDto: Partial<Task>,
  ) {
    return this.tasksService.create(user.id, taskDto);
  }

  @Patch(':id/toggle')
  async toggleTask(
    @CurrentUser() user: { id: string },
    @Param('id') id: string,
    @Body('date') date: string,
    @Body('completed') completed: boolean,
  ) {
    return this.tasksService.toggleCompletion(user.id, id, date, completed);
  }

  @Delete(':id')
  async deleteTask(
    @CurrentUser() user: { id: string },
    @Param('id') id: string,
  ) {
    return this.tasksService.remove(user.id, id);
  }
}
