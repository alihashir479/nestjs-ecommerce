import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { ShippingRuleService } from "./shipping-rule.service";
import { ShippingRuleController } from "./shipping-rule.controller";
import { AuthMiddleware } from "@/cores/middleware/auth.middleware";
import { JwtModule } from "@nestjs/jwt";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ShippingRules } from "./entities/shipping-rule.entity";

@Module({
  imports: [
    TypeOrmModule.forFeature([ShippingRules]),
    JwtModule
  ],
  providers: [ShippingRuleService],
  controllers: [ShippingRuleController],
  exports: [ShippingRuleService]
})

export class ShippingRuleModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('*')
  }
}