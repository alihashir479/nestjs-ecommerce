import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, ParseIntPipe, Patch, Post, Query, UploadedFile, UseGuards, UseInterceptors } from "@nestjs/common";
import { CreateProductDto } from "./dto/create-product.dto";
import { ProductService } from "./product.service";
import { AuthGuard } from "@/cores/guards/auth.guards";
import { UpdateProductDto } from "./dto/update-product.dto";
import { FileInterceptor } from "@nestjs/platform-express";
import { UploadService } from "@/upload/upload.service";
import { uploadFileToDiskStorage } from "@/cores/config/upload.config";
import { diskStorage } from "multer";
import path from "path";
import { FileSizeValidationPipe } from "@/pipes/file-validation.pipe";

@Controller('products')
export class ProductController {
  constructor(
    private readonly productService: ProductService,
    private readonly uploadService: UploadService
  ) {}

  @UseGuards(AuthGuard)
  @Post()
  async createProduct(@Body() createProductDto: CreateProductDto) {
    const product = await this.productService.createProduct(createProductDto)
    return {
      message: 'Product created!',
      data: product
    }
  }

  @UseGuards(AuthGuard)
  @Get('')
  async findAllProducts(
    @Query('sortBy') sortBy: string,
    @Query('name') name: string,
    @Query('page') page: string 
  ) {
    const { data: products, meta } = await this.productService.findAllProducts(sortBy, name, page)
    return {
      data: products,
      meta,
      message: 'Product data!'
    }
  }
  
  @UseGuards(AuthGuard)
  @Get('/:id')
  async getProduct(@Param('id', ParseIntPipe) id: number) {
    const product = await this.productService.getProductById(id)
    return {
      message: 'Product fetched successfully!',
      data: product
    }
  }

  @UseGuards(AuthGuard)
  @Get('/slug/:slug')
  async getProductBySluf(@Param('slug') slug: string) {
    const product = await this.productService.getProductBySlug(slug)
    return {
      message: 'Product fetched successfully!',
      data: product
    }
  }

  @UseGuards(AuthGuard)
  @Patch('/:id')
  async updateProduct(@Param('id', ParseIntPipe) id: number, @Body() updateProductDto: UpdateProductDto) {
    const product = await this.productService.updateProduct(id, updateProductDto)
    return {
      message: 'Product update successfully!',
      data: product
    }
  }
  
  @UseGuards(AuthGuard)
  @Delete('/:id')
  async deleteProduct(@Param('id', ParseIntPipe) id: number) {
    await this.productService.deleteProduct(id)
    return {
      message: 'Product has been deleted!'
    }
  }

  @Post('/:productId/upload-image/')
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('file', {
    storage: diskStorage ({
      destination: path.join(__dirname, '..', '..', 'uploads', 'products'),
      filename: (req, file, cb) => {
        const uniqueSuffix = Date.now()
        cb(null, uniqueSuffix + '-' + file.originalname)
      }
    })
  }))
  async uploadFile(
    @Param('productId', ParseIntPipe) productId: number,
    @UploadedFile(
      new FileSizeValidationPipe()
    ) file: Express.Multer.File,
  ) {
    await this.productService.uploadProductImage(file, productId)
    return {
      data: {},
      message: 'Image has been uploaded'
    }
  }
  
}