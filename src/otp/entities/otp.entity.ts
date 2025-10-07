import { UserEntity } from "../../user/entities/user.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { OTPTypes } from "../types/OtpTypes";

@Entity({ name: 'otp' })
export class OTP {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  token: string

  @ManyToOne(() => UserEntity, { nullable: false })
  @JoinColumn()
  user: UserEntity
  
  @Column()
  expiredAt: Date

  @Column({ type: 'enum', enum: OTPTypes })
  type: OTPTypes

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP'})
  createdAt: Date
}