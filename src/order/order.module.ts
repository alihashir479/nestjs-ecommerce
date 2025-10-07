import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { OrderService } from "./order.service";
import { OrderController } from "./order.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Order } from "./entites/order.entity";
import { OrderDetail } from "./entites/order-detail.entity";
import { CartModule } from "@/carts/carts.module";
import { AuthMiddleware } from "@/cores/middleware/auth.middleware";
import { JwtModule } from "@nestjs/jwt";
import { ShippingAddressModule } from "@/shipping-address/shipping-address.module";
import { ShippingRuleModule } from "@/shipping-rule/shipping-rule.module";
import { UserModule } from "@/user/user.module";

@Module({
  imports: [
    TypeOrmModule.forFeature([Order, OrderDetail]),
    CartModule,
    JwtModule,
    ShippingAddressModule,
    ShippingRuleModule,
    UserModule
  ],
  providers: [OrderService],
  controllers: [OrderController],
  exports: [OrderService]
})
export class OrderModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('*')
  }
}