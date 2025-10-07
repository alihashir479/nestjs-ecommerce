import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { CreateVariantDto } from "./dto/create-variant.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { Variant } from "./entities/variant.entity";
import { Repository } from "typeorm";
import { ProductService } from "@/product/product.service";
import { VariantResponseDto } from "./dto/response.dto";

@Injectable()
export class VariantService {
  constructor(
    @InjectRepository(Variant)
    private readonly variantRepository: Repository<Variant>,
    private readonly productService: ProductService
  ) {}
  async createVariant(createVariantDto: CreateVariantDto) {
    const { name, productId } = createVariantDto
    const product = await this.productService.findOne('id', productId)
    if(!product) {
      throw new HttpException('Product not found', HttpStatus.NOT_FOUND)
    }

    const variant = new Variant()
    variant.product = product
    variant.name = name.toLowerCase()

    await this.variantRepository.save(variant)

    return new VariantResponseDto(variant)
  }

  async getProductVariants(productId: number) {
    const product = await this.productService.findOne('id', productId)
    if(!product) {
      throw new HttpException('Product not found', HttpStatus.NOT_FOUND)
    }

    const variants = await this.variantRepository.find({ where: { product }})
    return variants
  }

  async findVariantById(variantId: number) {
    const variant = await this.variantRepository.findOne({ where: { id: variantId }})
    return variant
  }

  async deleteVariant(variantId: number) {
    const variant = await this.variantRepository.findOne({ where: { id: variantId }})
    if(!variant) {
      throw new HttpException('Variant not found', HttpStatus.NOT_FOUND)
    }
    try {
      await this.variantRepository.remove(variant)
    } catch(err) {
      if(err instanceof HttpException) {
        throw err
      }
      if(err.name === 'QueryFailedError') {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR)
      }
      throw new HttpException('Something goes wrong', HttpStatus.INTERNAL_SERVER_ERROR)
    }
  }
}