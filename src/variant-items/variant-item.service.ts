import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { VariantItem } from "./entities/variant-items.entity";
import { Repository } from "typeorm";
import { VariantService } from "@/variant/variant.service";
import { CreateVariantItem } from "./dto/create-variant-item.dto";
import { ResponseVariantItem } from "./dto/response-variant-item.dto";

@Injectable()
export class VariantItemService {
  constructor(
    @InjectRepository(VariantItem)
    private readonly variantItemRepository: Repository<VariantItem>,
    private readonly vartiantService: VariantService
  ) {}

  async createVariantItem(createVariantItem: CreateVariantItem) {
    const { value, variantId, price } = createVariantItem
    const variant = await this.vartiantService.findVariantById(variantId)
    if(!variant) {
      throw new HttpException('Variant not found', HttpStatus.NOT_FOUND)
    }

    const variantItem = new VariantItem()
    variantItem.value = value
    variantItem.variant = variant
    variantItem.price = price

    await this.variantItemRepository.save(variantItem)
    return new ResponseVariantItem(variantItem)
  }

  async findVariantItemsByVariant(variantId: number) {
    const variant = await this.vartiantService.findVariantById(variantId)
    if(!variant) {
      throw new HttpException('Variant not found', HttpStatus.NOT_FOUND)
    }

    const variantItems = await this.variantItemRepository.find({ where: { variant }})
    return variantItems
  }

  async findVariantItem(variantItemId: number) {
    const variantItem = await this.variantItemRepository.findOne(
      { 
        where: { id: variantItemId },
        relations: { 
          variant: {
            product: true
          } 
        }
      }
    )
    if(!variantItem) {
      throw new HttpException('Variant Item not found', HttpStatus.NOT_FOUND)
    }
    return variantItem
  }
}