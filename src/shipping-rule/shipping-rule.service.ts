import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ShippingRules } from "./entities/shipping-rule.entity";
import { Repository } from "typeorm";
import { CreateShippingRuleDto } from "./dto/create-shipping-rule.dto";
import { UpdateShippingRuleDto } from "./dto/update-shipping-rule.dto";

@Injectable()
export class ShippingRuleService {
  constructor(
    @InjectRepository(ShippingRules)
    private readonly shippingRuleRepository: Repository<ShippingRules>
  ) {}
    
  async createShippingRule(createShippingRuleDto: CreateShippingRuleDto) {
    const {
      type,
      cost,
      estimatedDay
    } = createShippingRuleDto

    const shippingRule = new ShippingRules()
    shippingRule.type = type
    shippingRule.cost = cost
    shippingRule.estimatedDay = estimatedDay

    await this.shippingRuleRepository.save(shippingRule)
    return shippingRule
  }

  async findById(id: number): Promise<ShippingRules | null> {
    const shippingRule = await this.shippingRuleRepository.findOne({
      where: {
        id,
        status: true
      }
    })
    return shippingRule
  }

  async getShippingRule(id: number) {
    const shippingRule = await this.findById(id)
    if(!shippingRule) {
      throw new HttpException('Not found', HttpStatus.NOT_FOUND)
    }
    return shippingRule
  }

  isValidEstimateDay(day: number): boolean {
    return typeof day === 'number' && !Number.isNaN(day) 
  }

  async updateShippingRule(id: number, updateShippingRuleDto: UpdateShippingRuleDto) {
    const shippingRule = await this.findById(id)
    if(!shippingRule) {
      throw new HttpException('Not found', HttpStatus.NOT_FOUND)
    }

    const { cost, estimatedDay } = updateShippingRuleDto
    shippingRule.cost = cost || shippingRule.cost
    shippingRule.estimatedDay = this.isValidEstimateDay(estimatedDay) ? estimatedDay : shippingRule.estimatedDay

    await this.shippingRuleRepository.save(shippingRule)
    return shippingRule
  }
}