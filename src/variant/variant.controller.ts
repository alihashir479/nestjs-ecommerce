import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, UseGuards } from "@nestjs/common";
import { CreateVariantDto } from "./dto/create-variant.dto";
import { VariantService } from "./variant.service";
import { AuthGuard } from "@/cores/guards/auth.guards";

@Controller('variants')
export class VariantController {
  constructor(
    private readonly variantService: VariantService
  ) {}
  @Post('')
  @UseGuards(AuthGuard)
  async createVariant(@Body() createVariantDto: CreateVariantDto) {
    const variant = await this.variantService.createVariant(createVariantDto)
    return {
      message: 'Variant created!',
      data: variant
    }
  }

  @Get('products/:productId')
  @UseGuards(AuthGuard)
  async getProductVariants(@Param('productId', ParseIntPipe) productId: number) {
    const variants = await this.variantService.getProductVariants(productId)
    return {
      data: variants
    }
  }

  @Delete('/:variantId')
  @UseGuards(AuthGuard)
  async deleteVariant(@Param('variantId', ParseIntPipe) variantId: number) {
    await this.variantService.deleteVariant(variantId)
    return {
      message: 'success',
      data: {}
    }
  }
}