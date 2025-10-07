import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { CartController } from "./carts.controller";
import { CartService } from "./carts.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Cart } from "./entities/cart.entity";
import { CartItem } from "./entities/cart-item.entity";
import { VariantItemModule } from "@/variant-items/variant-item.module";
import { UserModule } from "@/user/user.module";
import { AuthMiddleware } from "@/cores/middleware/auth.middleware";
import { JwtModule } from "@nestjs/jwt";

@Module({
  imports: [
    TypeOrmModule.forFeature([Cart, CartItem]),
    VariantItemModule,
    UserModule,
    JwtModule
  ],
  providers: [CartService],
  controllers: [CartController],
  exports: [CartService]
})
export class CartModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('*')
  }
}