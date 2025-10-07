import { AuthGuard } from "@/cores/guards/auth.guards";
import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Put, UseGuards } from "@nestjs/common";
import { CreateShippingRuleDto } from "./dto/create-shipping-rule.dto";
import { ShippingRuleService } from "./shipping-rule.service";
import { UpdateShippingRuleDto } from "./dto/update-shipping-rule.dto";

@Controller('shipping-rules')
@UseGuards(AuthGuard)
export class ShippingRuleController {
  constructor(
    private readonly shippingRuleService: ShippingRuleService
  ) {}
  @Post()
  async createShippingRule(
    @Body() createShippingRuleDto: CreateShippingRuleDto
  ) {
    const shippingRule = await this.shippingRuleService.createShippingRule(createShippingRuleDto)
    return {
      data: shippingRule,
      message: 'Shipping rule created!'
    }
  }

  @Get('/:id')
  async getShippingRule(@Param('id', ParseIntPipe) id: number) {
    const shippingRule = await this.shippingRuleService.getShippingRule(id)
    return {
      data: shippingRule
    }
  }

  @Patch('/:id')
  async updateShippingRule(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateShippingRuleDto: UpdateShippingRuleDto
  ) {
    const shippingRule = await this.shippingRuleService.updateShippingRule(id, updateShippingRuleDto)
    return {
      data: shippingRule
    }
  }
}