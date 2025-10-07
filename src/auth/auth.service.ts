import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { LoginUserDto } from "./dto/loginUserDto";
import { UserRespository } from "@/user/user.respository";
import * as bcrypt from 'bcryptjs'
import { OTPService } from "@/otp/otp.service";
import { JwtService } from "@nestjs/jwt";
import { ResetPasswordDto } from "./dto/reset-password.dto";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepository: UserRespository,
    private readonly otpService: OTPService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService
  ) {}
  async login(loginUserDto: LoginUserDto) {
    const { email, password, otp } = loginUserDto
    const user = await this.userRepository.findOne('email', email)

    if(!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND)
    }

    const passwordMatched = await bcrypt.compare(password, user.password)

    if(!passwordMatched) {
      throw new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED)
    }

    if(!user.isActive) {
      if(!otp) {
        throw new HttpException('Please first verify user using otp send to your email', HttpStatus.BAD_REQUEST)
      }

      await this.otpService.verifyOtp(user, otp)
      user.isActive = true
      await this.userRepository.saveUser(user)
    }

    const payload = { id: user.id, email: user.email }
    const token = this.jwtService.sign(payload)
    
    return {
      token,
      id: user.id,
      email: user.email
    }

  }

  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    const { token, password } = resetPasswordDto
    try {
      const decode = this.jwtService.verify(token, {
        secret: this.configService.get('RESET_PASSWORD_SECRET')
      })
      const user = await this.userRepository.findById(decode.id)
      if(!user) {
        throw new HttpException('User not found', HttpStatus.NOT_FOUND)
      }

      const hashedPassword = await bcrypt.hash(password, 10)
      user.password = hashedPassword

      await this.userRepository.saveUser(user)
      return user
    }
    catch(err) {
      if(err instanceof HttpException) {
        throw err
      }
      if(err.name === 'TokenExpiredError') {
        throw new HttpException('Token has been expired', HttpStatus.BAD_REQUEST)
      }

      if(err.name === 'JsonWebTokenError') {
        throw new HttpException('Invalid token', HttpStatus.BAD_REQUEST)
      }

      throw new HttpException('Something goes wrong', HttpStatus.INTERNAL_SERVER_ERROR)
    }  
  }
}