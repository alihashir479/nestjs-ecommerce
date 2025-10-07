import { Module } from "@nestjs/common";
import { OTPService } from "./otp.service";
import { OTPRespository } from "./otp.repository";
import { TypeOrmModule } from "@nestjs/typeorm";
import { OTP } from "./entities/otp.entity";

@Module({
  imports: [TypeOrmModule.forFeature([OTP])],
  controllers: [],
  providers: [OTPService, OTPRespository],
  exports: [OTPService]
})
export class OTPModule {}