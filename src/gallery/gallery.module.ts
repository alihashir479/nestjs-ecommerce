import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { GalleryService } from "./entities/gallery.service";
import { GalleryController } from "./entities/gallery.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ProductGallery } from "./entities/gallery.entity";
import { ProductModule } from "@/product/product.module";
import { AuthMiddleware } from "@/cores/middleware/auth.middleware";
import { JwtModule } from "@nestjs/jwt";

@Module({
  imports: [
    TypeOrmModule.forFeature([ProductGallery]),
    ProductModule,
    JwtModule
  ],
  controllers: [GalleryController],
  providers: [GalleryService]
})
export class GalleryModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('*')
  }
}