import { VariantItem } from "../entities/variant-items.entity"
export class ResponseVariantItem {
  readonly id: number
  readonly value: string

  constructor(variantItem: VariantItem) {
    this.id = variantItem.id
    this.value = variantItem.value
  }
}