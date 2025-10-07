import { BadRequestException, HttpException, HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Review } from "./entities/review.entity";
import { Repository } from "typeorm";
import { CreateReviewDto } from "./dto/create-review-dto";
import { ProductService } from "@/product/product.service";
import { UserService } from "@/user/user.service";
import { ReviewResponse } from "./dto/response-review.dto";
import { OrderService } from "@/order/order.service";
import { UpdateReviewDto } from "./dto/update-review-dto";

@Injectable()
export class ReviewService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewRepository: Repository<Review>,
    private readonly productService: ProductService,
    private readonly userService: UserService,
    private readonly orderService: OrderService
  ) {}

  async createReview(reviewDto: CreateReviewDto, userId: number) {
    const { productId, content, rating } = reviewDto

    const product = await this.productService.findOne('id', productId)
    if(!product) {
      throw new BadRequestException('Product not found')
    }

    const user = await this.userService.findById(userId)
    if(!user) {
      throw new HttpException('Something goes wrong', HttpStatus.INTERNAL_SERVER_ERROR)
    }

    if(rating === undefined || rating === null) {
      throw new BadRequestException('Rating is required')
    }

    const numericRating = Number(rating)
    if(Number.isNaN(numericRating) && !(numericRating >= 1 && numericRating <= 5)) {
      throw new BadRequestException('Review must be in range of [1-5]')
    }

    const review = new Review()
    review.content = content
    review.rating = rating
    review.product = product
    review.user = user

    await this.reviewRepository.save(review)
    return new ReviewResponse(review)
  }

  async findAllReviews(userId: number) {
    const reviews = await this.reviewRepository.find({
      where: {
        user: { id: userId }
      }
    })
    return reviews
  }

  async updateReview(reviewId: number, updateReviewDto: UpdateReviewDto) {
    const review = await this.reviewRepository.findOne({ where: { id: reviewId }})
    if(!review) {
      throw new NotFoundException('Review not found')
    }

    const { content, rating } = updateReviewDto

    if(content) review.content = content
    if(rating) {
      const numericRating = Number(rating)
      if(Number.isNaN(numericRating) || !(numericRating >= 1 && numericRating <= 5)) {
        throw new BadRequestException('Rating must be in range [1-5]')
      }
      review.rating = numericRating
    }

    await this.reviewRepository.save(review)
    return new ReviewResponse(review)
  }
}