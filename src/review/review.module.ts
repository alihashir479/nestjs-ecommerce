import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { ReviewController } from "./review.controller";
import { ReviewService } from "./review.service";
import { AuthMiddleware } from "@/cores/middleware/auth.middleware";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Review } from "./entities/review.entity";
import { JwtModule } from "@nestjs/jwt";
import { ProductModule } from "@/product/product.module";
import { UserModule } from "@/user/user.module";
import { OrderModule } from "@/order/order.module";

@Module({
  imports: [
    TypeOrmModule.forFeature([Review]),
    ProductModule,
    UserModule,
    OrderModule,
    JwtModule
  ],
  controllers: [ReviewController],
  providers: [ReviewService]
})
export class ReviewModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('*')
  }
}