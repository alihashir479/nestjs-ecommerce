import { Review } from "../entities/review.entity";

export class ReviewResponse {
  private readonly id: number
  private readonly rating: number
  private readonly content: string
  constructor(review: Review) {
    this.id = review.id
    this.content = review.content
    this.rating = review.rating
  }
}