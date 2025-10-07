import { InjectRepository } from "@nestjs/typeorm";
import { OTP } from "./entities/otp.entity";
import { MoreThan, Repository } from "typeorm";
import { CreateOtp } from "./types/OtpTypes";
import { UserEntity } from "@/user/entities/user.entity";

export class OTPRespository {
  constructor(
    @InjectRepository(OTP)
    private readonly otpRepository: Repository<OTP>
  ){}

  async createOtp(createOtp: CreateOtp): Promise<OTP | null> {
    const otp = await this.otpRepository.save(createOtp)
    return otp
  }

  async saveOtp(otp: OTP): Promise<OTP> {
    return this.otpRepository.save(otp)
  }

  async findOtpByUser(user: UserEntity):Promise<OTP | null> {
    const otp = await this.otpRepository.findOne({
      where: {
        user: { id: user.id },
        expiredAt: MoreThan(new Date())
      }
    })
    return otp
  }

  async findOne<K extends keyof OTP>(key: K, value: OTP[K]): Promise<OTP | null> {
    const otp = await this.otpRepository.findOne({
      where: {
        [key]: value
      }
    })
    return otp
  }
}