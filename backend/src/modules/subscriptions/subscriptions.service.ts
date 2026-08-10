import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Subscription } from './entities/subscription.entity';

@Injectable()
export class SubscriptionsService {
  constructor(
    @InjectRepository(Subscription)
    private readonly subscriptionsRepository: Repository<Subscription>,
  ) {}

  async create(subscriptionDto: {
    endpoint: string;
    keys: Record<string, string>;
  }): Promise<Record<string, never>> {
    if (
      !subscriptionDto ||
      !subscriptionDto.endpoint ||
      !subscriptionDto.keys
    ) {
      throw new BadRequestException('Invalid subscription object');
    }

    const subscription = this.subscriptionsRepository.create({
      endpoint: subscriptionDto.endpoint,
      keys: subscriptionDto.keys,
    });

    // Using save will automatically perform an insert or update since we provide the primary key
    await this.subscriptionsRepository.save(subscription);

    return {};
  }
}
