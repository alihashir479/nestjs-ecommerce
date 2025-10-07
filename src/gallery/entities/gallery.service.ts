import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ProductGallery } from "./gallery.entity";
import { Repository } from "typeorm";
import { ProductService } from "@/product/product.service";

@Injectable()
export class GalleryService {
  constructor(
    @InjectRepository(ProductGallery)
    private readonly galleryRepository: Repository<ProductGallery>,
    private readonly productService: ProductService
  ) {}
  async uploadGallery(productId: number, files: Express.Multer.File[]) {
    const product = await this.productService.findOne('id', productId)
    if(!product) {
      throw new HttpException('Product not found', HttpStatus.NOT_FOUND)
    }

    const apiPromises:Promise<ProductGallery>[] = []

    for(const file of files) {
      const gallery = new ProductGallery()
      gallery.imagePath = file.path
      gallery.product = product
      apiPromises.push(this.galleryRepository.save(gallery))
    }

    await Promise.all(apiPromises)
  }
}