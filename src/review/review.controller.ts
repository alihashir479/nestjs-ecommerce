import { AuthGuard } from "@/cores/guards/auth.guards";
import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from "@nestjs/common";
import { ReviewService } from "./review.service";
import { CreateReviewDto } from "./dto/create-review-dto";
import { type AuthRequest } from "@/auth/interface/request.interface";
import { UpdateReviewDto } from "./dto/update-review-dto";

@Controller('reviews')
@UseGuards(AuthGuard)
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @Post('')
  async createReview(
    @Body() reviewDto: CreateReviewDto,
    @Req() authRequest: AuthRequest
  ) {
    const userId = authRequest?.user?.id!
    const review = await this.reviewService.createReview(reviewDto, userId)
    return {
      message: 'Review Created',
      data: review
    }
  }

  @Get('')
  async findAllReviews(@Req() authRequest: AuthRequest) {
    const userId = authRequest.user?.id!
    const reviews = await this.reviewService.findAllReviews(userId)
    return {
      data: reviews
    }
  }

  @Patch('/:reviewId')
  async updateReview(
    @Param('reviewId', ParseIntPipe) reviewId: number,
    @Body() updateReviewDto: UpdateReviewDto
  ) {
    const updatedReview = await this.reviewService.updateReview(reviewId, updateReviewDto)
    return {
      data: updatedReview
    }
  }
}