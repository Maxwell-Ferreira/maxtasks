import { Controller, Get, Put, Body, UseGuards } from '@nestjs/common';
import { SettingsService } from './settings.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get()
  async getSettings(@CurrentUser() user: { id: string }) {
    return this.settingsService.findAll(user.id);
  }

  @Put()
  async updateSettings(
    @CurrentUser() user: { id: string },
    @Body('offset') offset: number | string,
  ) {
    return this.settingsService.updateOffset(user.id, offset);
  }
}
