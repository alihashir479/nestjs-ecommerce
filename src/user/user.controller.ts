import { Body, Controller, Get, Post, Req, UseGuards, UsePipes, ValidationPipe } from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user.dto";
import { UserService } from "./user.service";
import { RequestTokenDto } from "./dto/request-token.dto";
import { ForgotPasswordDto } from "./dto/forgot-password.dto";
import { type AuthRequest } from "@/auth/interface/request.interface";
import { AuthGuard } from "@/cores/guards/auth.guards";

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @UsePipes(new ValidationPipe())
  @Post('/register')
  async createUser(@Body('user') createUserDto: CreateUserDto) {
    await this.userService.createUser(createUserDto)
    return { message: 'User created successfully. For verify, please use OTP sent to your email' }
  }

  @Post('request-token')
  async requestToken(@Body(new ValidationPipe()) requestTokenDto: RequestTokenDto) {
    await this.userService.requestToken(requestTokenDto)
    return { message: 'Otp generated and send to your email' }
  }

  @Post('forgot-password')
  async forgotPassword(@Body(new ValidationPipe()) forgotPasswordDto: ForgotPasswordDto) {
    await this.userService.forgotPassword(forgotPasswordDto)
    return { message: 'Reset password link has been semne to your email' }
  }

  @Get('me')
  @UseGuards(AuthGuard)
  async getCurrentUser(@Req() request: AuthRequest) {
    return this.userService.getCurrentUser(request.user?.id!)
  }
}