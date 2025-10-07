import { Variant } from "../entities/variant.entity";

export class VariantResponseDto {
  readonly id: number
  readonly name: string
  constructor(variant: Variant) {
    this.id = variant.id
    this.name = variant.name
  }
}