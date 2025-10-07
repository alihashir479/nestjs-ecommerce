import { UserEntity } from "../entities/user.entity"

export class UserResponseDto {
  readonly id: number
  readonly username: string
  readonly email: string
  readonly role: string
  constructor(user: UserEntity) {
    this.id = user.id
    this.username = user.username
    this.email = user.email
    this.role = user.role.name
  }
}