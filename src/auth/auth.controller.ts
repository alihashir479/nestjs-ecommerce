import { Body, Controller, Post, UsePipes, ValidationPipe } from "@nestjs/common";
import { LoginUserDto } from "./dto/loginUserDto";
import { AuthService } from "./auth.service";
import { ResetPasswordDto } from "./dto/reset-password.dto";

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body(new ValidationPipe()) loginUserDto: LoginUserDto) {
    return this.authService.login(loginUserDto)
  }

  @Post('reset-password')
  async resetPassword(@Body(new ValidationPipe()) resetPasswordDto: ResetPasswordDto) {
    await this.authService.resetPassword(resetPasswordDto)
    return { message: 'Password has been reset successfully!' }
  }
}