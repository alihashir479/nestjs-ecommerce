import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { UserEntity } from "./entities/user.entity";
import { Repository } from "typeorm";
import { CreateUserDto } from "./dto/create-user.dto";

@Injectable()
export class UserRespository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>
  ) {}

  async createUser(user: CreateUserDto): Promise<UserEntity> {
    const newUser = new UserEntity()
    Object.assign(newUser, user)
    return await this.userRepository.save(newUser)
  }

  async updateUser(userId: number, user: UserEntity):Promise<void> {
    await this.userRepository.update(userId, user)
  }

  async saveUser(user: UserEntity): Promise<UserEntity> {
    return this.userRepository.save(user)
  }

  async findById(id: number):Promise<UserEntity | null>{
    return await this.userRepository.findOne({where: { id }, relations: { role: true }});
  }

  async findOne<K extends keyof UserEntity>(attr: K, value: UserEntity[K]):Promise<UserEntity | null> {
    const user = await this.userRepository.findOne({
      where: { [attr]: value }
    })
    return user
  }
}