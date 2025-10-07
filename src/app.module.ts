import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import getDbConfig from './ormconfig'
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserModule } from './user/user.module';
import { EmailModule } from './email/email.module';
import { AuthModule } from './auth/auth.module';
import { RoleModule } from './role/role.module';
import { EndpointModule } from './endpoint/endpoint.module';
import { CategoryModule } from './category/category.module';
import { ProductModule } from './product/product.module';
import { GalleryModule } from './gallery/gallery.module';
import { VariantModule } from './variant/variant.module';
import { VariantItemModule } from './variant-items/variant-item.module';
import { CartModule } from './carts/carts.module';
import { ShippingAddressModule } from './shipping-address/shipping-address.module';
import { ShippingRuleModule } from './shipping-rule/shipping-rule.module';
import { OrderModule } from './order/order.module';
import { ReviewModule } from './review/review.module';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => getDbConfig(configService),
      inject: [ConfigService]
    }),
    ConfigModule.forRoot({ isGlobal: true }),
    UserModule,
    EmailModule,
    AuthModule,
    RoleModule,
    EndpointModule,
    CategoryModule,
    ProductModule,
    GalleryModule,
    VariantModule,
    VariantItemModule,
    CartModule,
    ShippingAddressModule,
    ShippingRuleModule,
    OrderModule,
    ReviewModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
