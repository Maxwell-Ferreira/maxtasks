import {
  Controller,
  Post,
  Body,
  UnauthorizedException,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  async login(@Body() signInDto: { email: string; password: string }) {
    const user = await this.authService.validateUser(
      signInDto.email,
      signInDto.password,
    );
    if (!user) {
      throw new UnauthorizedException('E-mail ou senha inválidos');
    }
    return this.authService.login(user);
  }

  @Post('register')
  async register(@Body() signUpDto: { email: string; password: string }) {
    if (!signUpDto.email || !signUpDto.password) {
      throw new UnauthorizedException('Email and password are required');
    }
    return this.authService.register(signUpDto.email, signUpDto.password);
  }
}
