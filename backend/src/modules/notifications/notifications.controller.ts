import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Controller('vapid-public-key')
export class NotificationsController {
  constructor(private configService: ConfigService) {}

  @Get()
  getVapidPublicKey() {
    return this.configService.get<string>('VAPID_PUBLIC_KEY');
  }
}
