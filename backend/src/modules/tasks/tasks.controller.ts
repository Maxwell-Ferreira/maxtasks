import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Task } from './entities/task.entity';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  async getTasks(@Query('date') dateStr: string) {
    return this.tasksService.findAll(dateStr);
  }

  @Post()
  async createTask(@Body() taskDto: Partial<Task>) {
    return this.tasksService.create(taskDto);
  }

  @Put(':id/toggle')
  async toggleTask(
    @Param('id') id: string,
    @Body('date') date: string,
    @Body('completed') completed: boolean,
  ) {
    return this.tasksService.toggleCompletion(id, date, completed);
  }

  @Delete(':id')
  async deleteTask(@Param('id') id: string) {
    return this.tasksService.remove(id);
  }
}
