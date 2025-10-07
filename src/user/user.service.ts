import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { UserRespository } from "./user.respository";
import { CreateUserDto } from "./dto/create-user.dto";
import { UserEntity } from "./entities/user.entity";
import * as bcrypt from 'bcryptjs'
import { OTPService } from "@/otp/otp.service";
import { OTPTypes } from "@/otp/types/OtpTypes";
import { EmailService } from "@/email/email.service";
import { RequestTokenDto } from "./dto/request-token.dto";
import { ForgotPasswordDto } from "./dto/forgot-password.dto";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { RoleService } from "@/role/role.service";
import { UserResponseDto } from "./dto/response-user.dto";

@Injectable()
export class UserService {
  constructor(
    private readonly userRespository: UserRespository,
    private readonly otpService: OTPService,
    private readonly emailService: EmailService,
    private readonly roleService: RoleService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService
  ) {}

  async createUser(createUserDto: CreateUserDto):Promise<UserEntity> {
    const { email, username, role, password } = createUserDto

    const emailExist = await this.userRespository.findOne('email', email)
    if(emailExist) {
      throw new HttpException('User already exists with this emai', HttpStatus.BAD_REQUEST)
    }

    const usernameExist = await this.userRespository.findOne('username', username)
    if(usernameExist) {
      throw new HttpException('Username already taken!', HttpStatus.BAD_REQUEST)
    }

    const isValidRole = await this.roleService.getRole(role)
    if(!isValidRole) {
      throw new HttpException('Role not found', HttpStatus.NOT_FOUND)
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    const user = await this.userRespository.createUser({
      email,
      username,
      role,
      password: hashedPassword
    })

    await this.generateOtpAndEmail(user, OTPTypes.OTP)

    return user
  }

  async generateOtpAndEmail(user: UserEntity, otpType: OTPTypes) {
    const otp = await this.otpService.generateOtp(user, otpType)
    const emailDto = {
      receipents: [user.email],
      subject: 'Otp for Registration',
      html: `Please use below token to register. <br /> OTP: <strong>${otp}</strong>`
    }
    await this.emailService.sendMail(emailDto)
  }

  async requestToken(requestTokenDto: RequestTokenDto) {
    const { email } = requestTokenDto
    const user = await this.userRespository.findOne('email', email)
    if(!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND)
    }

    await this.generateOtpAndEmail(user, OTPTypes.OTP)
  }

  async forgotPassword(forgotPasswordDto: ForgotPasswordDto) {
    const { email } = forgotPasswordDto
    const user = await this.userRespository.findOne('email', email)
    if(!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND)
    }

    const token = this.jwtService.sign({ id: user.id })
    const resetLink = `${this.configService.get('RESET_PASSWORD_LINK')}?token=${token}`

    const emailDto = {
      receipents: [user.email],
      subject: 'Reset Password',
      html: `Please use below link to reset your password <br /> Link: ${resetLink}`
    }

    await this.emailService.sendMail(emailDto)
     
  }

  async getCurrentUser(userId: number):Promise<UserResponseDto> {
    const user = await this.userRespository.findById(userId)
    if(!user) {
      throw new HttpException('Something goes wrong', HttpStatus.BAD_REQUEST)
    }
    return new UserResponseDto(user)
  }

  async findById(id: number):Promise<UserEntity | null> {
    const user = await this.userRespository.findById(id)
    return user
  }
}