import { Controller, Get, Put, Body } from '@nestjs/common';
import { SettingsService } from './settings.service';

@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get()
  async getSettings() {
    return this.settingsService.findAll();
  }

  @Put()
  async updateSettings(@Body('offset') offset: number | string) {
    return this.settingsService.updateOffset(offset);
  }
}
