import { Product } from "@/product/entities/product.entity";
import { Injectable } from "@nestjs/common";

@Injectable()
export class UploadService {

  async uploadProductImage(file: Express.Multer.File, productId: number) {

  }
}