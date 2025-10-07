import { Body, Controller, Get, Param, ParseIntPipe, Post, UseGuards } from "@nestjs/common";
import { CreateVariantItem } from "./dto/create-variant-item.dto";
import { VariantItemService } from "./variant-item.service";
import { AuthGuard } from "@/cores/guards/auth.guards";

@Controller('variant-items')
export class VariantItemController {
  constructor(private readonly variantItemService: VariantItemService) {}
  @Post()
  @UseGuards(AuthGuard)
  async createVariantItem(@Body() createVariantItem: CreateVariantItem) {
    const variant = await this.variantItemService.createVariantItem(createVariantItem)
    return {
      message: 'variant item created',
      data: variant
    }
  }

  @Get('variants/:variantId')
  @UseGuards(AuthGuard)
  async findVariantItemsByVariant(@Param('variantId', ParseIntPipe) variantId: number) {
    const variantItems = await this.variantItemService.findVariantItemsByVariant(variantId)
    return {
      data: variantItems
    }
  }

  @Get('/:variantItemId')
  @UseGuards(AuthGuard)
  async findVariantItem(@Param('variantItemId', ParseIntPipe) variantItemId: number) {
    const variantItem = await this.variantItemService.findVariantItem(variantItemId)
    return {
      data: variantItem
    }
  }
}