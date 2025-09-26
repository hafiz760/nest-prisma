import { Controller, Get } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';

@Controller('user')
export class UserController {
  @Get()
  @Throttle(1, 60) // 1 requests per 60 seconds
  getUsers() {
    return [{ id: 1, name: 'John Doe' }];
  }
}
