import { Controller, Post, Body } from '@nestjs/common';
import { SubscriptionsService } from './subscriptions.service';

@Controller('subscribe')
export class SubscriptionsController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  @Post()
  async subscribe(
    @Body() subscriptionDto: { endpoint: string; keys: Record<string, string> },
  ) {
    return this.subscriptionsService.create(subscriptionDto);
  }
}
