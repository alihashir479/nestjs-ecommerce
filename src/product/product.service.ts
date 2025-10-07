import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { CreateProductDto } from "./dto/create-product.dto";
import { CategoryService } from "@/category/category.service";
import { InjectRepository } from "@nestjs/typeorm";
import { Product } from "./entities/product.entity";
import { ILike, Repository } from "typeorm";
import { UpdateProductDto } from "./dto/update-product.dto";
import { unlink } from "fs/promises";

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
    private readonly categoryService: CategoryService
  ) {}
  async createProduct(createProductDto: CreateProductDto) {
    const { 
      categoryId
    } = createProductDto

    const category = await this.categoryService.findById(categoryId)
    if(!category) {
      throw new HttpException('Category not found', HttpStatus.NOT_FOUND)
    }

    const product = this.productRepository.create({
      name: createProductDto.name,
      shortDescription: createProductDto.shortDescription,
      longDescription: createProductDto.longDescription,
      price: createProductDto.price,
      offerPrice: createProductDto.offerPrice,
      quantity: createProductDto.quantity,
      category: category
    })

    await this.productRepository.save(product)
    return product
  }

  async findAllProducts(sortBy: string, name: string, page: string) {
    const parsedPage = Number(page)
    const PAGE_SIZE = 10
    const CURRENT_PAGE = !isNaN(parsedPage) && parsedPage ? parsedPage : 1
    const SKIP = (CURRENT_PAGE - 1) * PAGE_SIZE
    let orderQuery = {}
    let searchQuery = { isActive: true }

    if(sortBy) {
      const [attr, order] = sortBy.split('-')
      orderQuery[attr] = (order && order.toUpperCase() === 'ASC') ? 'ASC' : 'DESC'
    }

    if(name) {
      searchQuery['name'] = ILike(`%${name}%`)
    }

    const [products, totalCount] = await this.productRepository.findAndCount(
      {
        order: orderQuery,
        where: searchQuery,
        take: PAGE_SIZE,
        skip: SKIP
      },
    )
    return {
      data: products,
      meta: {
        totalCount,
        currentPage: CURRENT_PAGE,
        totalPages: Math.ceil(totalCount / PAGE_SIZE)
      }
    }
  }

  async getProductById(id: number) {
    const product = await this.productRepository.findOne(
      { 
        where: { id, isActive: true },
        relations: { category: true, variants: true } 
      }
    )
    if(!product) {
      throw new HttpException('Product not found', HttpStatus.NOT_FOUND)
    }
    return product
  }

  async getProductBySlug(slug: string) {
    const product = await this.findOne('slug', slug)
    if(!product) {
      throw new HttpException('Product not found', HttpStatus.NOT_FOUND)
    }
    return product
  }

  async findOne<K extends keyof Product>(key: K, value: Product[K], attachCat = true): Promise<Product | null> {
    const product = await this.productRepository.findOne({
      where: {
        [key]: value,
        isActive: true
      },
      relations: {
        category: attachCat
      }
    })
    return product
  }

  async updateProduct(id: number, updateProductDto: UpdateProductDto) {
    const product = await this.productRepository.findOne({ where: { id }})
    if(!product) {
      throw new HttpException('Product not found', HttpStatus.NOT_FOUND)
    }

    if(updateProductDto.categoryId) {
      const category = await this.categoryService.findById(updateProductDto.categoryId)
      if(!category) {
        throw new HttpException('Category not found', HttpStatus.NOT_FOUND)
      }

      product.category = category
    }

    Object.assign(product, updateProductDto)
    await this.productRepository.save(product)
    return product
  }

  async deleteProduct(id: number) {
    const product = await this.productRepository.findOne({ where : { id }})
    if(!product) {
      throw new HttpException('Product not found', HttpStatus.NOT_FOUND)
    }

    product.isActive = false
    await this.productRepository.save(product)
  }

  async uploadProductImage(file: Express.Multer.File, productId: number) {
    const product = await this.findOne('id', productId)
    if(!product) {
      if(file.path) await unlink(file.path).catch(() => {})
      throw new HttpException('Product not found', HttpStatus.NOT_FOUND)
    }
    product.imagePath1 = file.path
    await this.productRepository.save(product)
  }
}