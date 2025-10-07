import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { VariantItemService } from "./variant-item.service";
import { VariantItemController } from "./variant-item.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import { VariantItem } from "./entities/variant-items.entity";
import { VariantModule } from "@/variant/variant.module";
import { AuthMiddleware } from "@/cores/middleware/auth.middleware";
import { JwtModule } from "@nestjs/jwt";

@Module({
  imports: [
    TypeOrmModule.forFeature([VariantItem]),
    VariantModule,
    JwtModule
  ],
  providers: [VariantItemService],
  controllers: [VariantItemController],
  exports: [VariantItemService]
})
export class VariantItemModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('*')
  }
}