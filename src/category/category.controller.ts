import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, ParseIntPipe, Patch, Post, UseGuards } from "@nestjs/common";
import { CreateCategoryDto } from "./dto/create-category.dto";
import { CategoryService } from "./category.service";
import { AuthGuard } from "@/cores/guards/auth.guards";
import { UpdateCategoryDto } from "./dto/update-category.dto";

@Controller('categories')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post()
  @UseGuards(AuthGuard)
  async createCategory(@Body() createCategoryDto: CreateCategoryDto){
    const category = await this.categoryService.createCategory(createCategoryDto)
    return {
      message: 'Category created succesfully',
      data: category
    }
  }

  @Get()
  @UseGuards(AuthGuard)
  async getCategories() {
    const categories = await this.categoryService.getAllCategories()
    return categories
  }

  @Get('/:id')
  @UseGuards(AuthGuard)
  async getCategory(@Param('id', ParseIntPipe) id: number) {
    const category = await this.categoryService.findById(id)
    if(!category) {
      throw new HttpException('Category not found', HttpStatus.NOT_FOUND)
    }
    return category
  }

  @Patch('/:id')
  @UseGuards(AuthGuard)
  async updateCategory(@Param('id', ParseIntPipe) id: number, @Body() updateCategoryDto: UpdateCategoryDto) {
    const category = await this.categoryService.updateCategory(id, updateCategoryDto)
    if(!category) {
      throw new HttpException('Category not found', HttpStatus.NOT_FOUND)
    }
    return category
  }

  @Delete('/:id')
  @UseGuards(AuthGuard)
  async deleteCategory(@Param('id', ParseIntPipe) id: number) {
    const category = await this.categoryService.findById(id)
    if(!category) {
      throw new HttpException('Category not found', HttpStatus.NOT_FOUND)
    }
    await this.categoryService.removeCategory(category)
    return {
      message: 'Category has been deleted',
      data: {}
    }
  }
}