import { UserEntity } from "@/user/entities/user.entity"

export enum OTPTypes {
  OTP = 'otp',
  RESET_PASSWORD = 'reset-password'
}

export type CreateOtp = {
  token: string
  expiredAt: Date
  type: OTPTypes
  user: UserEntity
}