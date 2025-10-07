import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { VariantService } from "./variant.service";
import { VariantController } from "./variant.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Variant } from "./entities/variant.entity";
import { ProductModule } from "@/product/product.module";
import { AuthMiddleware } from "@/cores/middleware/auth.middleware";
import { JwtModule } from "@nestjs/jwt";

@Module({
  imports: [
    TypeOrmModule.forFeature([Variant]),
    ProductModule,
    JwtModule
  ],
  providers: [VariantService],
  controllers: [VariantController],
  exports: [VariantService]
})
export class VariantModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('*')
  }
}