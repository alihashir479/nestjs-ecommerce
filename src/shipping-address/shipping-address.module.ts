import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { ShippingAddressService } from "./shipping-address.service";
import { ShippingAddressController } from "./shipping-address.controller";
import { AuthMiddleware } from "@/cores/middleware/auth.middleware";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ShippingAddress } from "./entities/shpping-address.entity";
import { JwtModule } from "@nestjs/jwt";
import { UserModule } from "@/user/user.module";

@Module({
  imports: [
    TypeOrmModule.forFeature([ShippingAddress]),
    JwtModule,
    UserModule
  ],
  providers: [ShippingAddressService],
  controllers: [ShippingAddressController],
  exports: [ShippingAddressService]
})
export class ShippingAddressModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('*')
  }
}