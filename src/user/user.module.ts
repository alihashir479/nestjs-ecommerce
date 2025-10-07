import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";
import { UserRespository } from "./user.respository";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserEntity } from "../user/entities/user.entity";
import { OTPModule } from "@/otp/otp.module";
import { EmailModule } from "@/email/email.module";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { AuthMiddleware } from "@/cores/middleware/auth.middleware";
import { RoleModule } from "@/role/role.module";

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity]), 
    OTPModule, 
    EmailModule,
    RoleModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('RESET_PASSWORD_SECRET'),
        signOptions: { expiresIn: '1h' }
      })
    })
  ],
  controllers: [UserController],
  providers: [UserService, UserRespository],
  exports: [UserService, UserRespository]
})
export class UserModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes(UserController)
  }
}