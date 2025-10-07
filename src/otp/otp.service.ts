import { UserEntity } from "@/user/entities/user.entity";
import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { OTPTypes } from "./types/OtpTypes";
import { randomInt } from 'crypto'
import * as bcrypt from 'bcryptjs'
import { OTPRespository } from "./otp.repository";

@Injectable()
export class OTPService {
  constructor(private readonly otpRepository: OTPRespository) {}
  async generateOtp(user: UserEntity, type: OTPTypes) {
    const otp = randomInt(100000, 999999).toString();
    const hashedOtp = await bcrypt.hash(otp, 10)
    const expiredAt = new Date(Date.now() + (5 * 1000 * 60))

    const otpRecord = await this.otpRepository.findOtpByUser(user)
    if(otpRecord) {
      otpRecord.token = hashedOtp
      otpRecord.expiredAt = expiredAt
      await this.otpRepository.saveOtp(otpRecord)
      return otp
    }

    await this.otpRepository.createOtp({
      token: hashedOtp,
      expiredAt,
      user,
      type
    })

    return otp
  }

  async verifyOtp(user: UserEntity, token: string) {
    const otp = await this.otpRepository.findOtpByUser(user)
    if(!otp) {
      throw new HttpException('Token expired!', HttpStatus.BAD_REQUEST)
    }

    const isMatched = await bcrypt.compare(token, otp.token)
    if(!isMatched) {
      throw new HttpException('wrong otp', HttpStatus.BAD_REQUEST)
    }

    return true
  }
}