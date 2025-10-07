import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { CreateCategoryDto } from "./dto/create-category.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { Category } from "./entities/category.entity";
import { IsNull, Not, Repository } from "typeorm";
import { UpdateCategoryDto } from "./dto/update-category.dto";

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>
  ) {}
  async createCategory(createCategoryDto: CreateCategoryDto): Promise<Category>{
    let parentCategory: Category | null = null
    const { parentId } = createCategoryDto
    if(parentId) {
      parentCategory = await this.findById(parentId)
      if(!parentCategory) {
        throw new HttpException('Parent category not found', HttpStatus.NOT_FOUND)
      }
    }
    const category = this.categoryRepository.create({
      name: createCategoryDto.name,
      description: createCategoryDto.description,
      parent: parentCategory ?? undefined
    })
    await this.categoryRepository.save(category)
    return category
  }

  async getAllCategories(): Promise<Category[]> {
    const categories = await this.categoryRepository.find({
      where: {
        parent: IsNull(),
      },
      relations: {
        children: true
      }
    })
    return categories
  }

  async getCategory(id: number) {
    const category = await this.findById(id)
    return category
  }

  async updateCategory(id: number, updateCategoryDto: UpdateCategoryDto):Promise<Category | null> {
    const category = await this.findById(id)
    if(!category) return null
    const { name, description } = updateCategoryDto
    
    if(name !== undefined) category.name = name
    if(description !== undefined) category.description = name

    await this.categoryRepository.save(category)
    return category
  }

  async removeCategory(category: Category) {
    category.isActive = false
    await this.categoryRepository.save(category)
  }

  async findOne<K extends keyof Category>(key: K, value: Category[K]): Promise<Category | null> {
    const category = await this.categoryRepository.findOne({ where: { [key]: value }})
    return category
  }

  async findById(id: number): Promise<Category | null> {
    const category = await this.categoryRepository.findOne({ where: { id }})
    return category
  }
}