import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Setting } from './entities/setting.entity';

@Injectable()
export class SettingsService {
  constructor(
    @InjectRepository(Setting)
    private readonly settingsRepository: Repository<Setting>,
  ) {}

  async findAll(userId: string): Promise<Record<string, string>> {
    const settings = await this.settingsRepository.find({ where: { userId } });
    return settings.reduce(
      (acc, row) => {
        acc[row.key] = row.value;
        return acc;
      },
      {} as Record<string, string>,
    );
  }

  async updateOffset(
    userId: string,
    offset: number | string,
  ): Promise<{ message: string }> {
    if (offset === undefined || offset === null) {
      throw new BadRequestException('Missing offset');
    }

    // Using upsert or save since we want to make sure the key exists
    const setting = await this.settingsRepository.findOne({
      where: { key: 'notification_offset', userId },
    });
    if (setting) {
      setting.value = String(offset);
      await this.settingsRepository.save(setting);
    } else {
      const newSetting = this.settingsRepository.create({
        key: 'notification_offset',
        value: String(offset),
        userId,
      });
      await this.settingsRepository.save(newSetting);
    }

    return { message: 'Settings updated' };
  }
}
