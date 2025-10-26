import { Controller, Delete, Get, Patch, Post, Put } from '@nestjs/common';
import { UserService } from './user.service';
@Controller('user')
export class UserController {
  constructor(private userService: UserService) { }
  @Get()
  getAllUsers() {
    return this.userService.getUsers();
  }
  @Post()
  CreateUser() {
    return this.userService.createUser();
  }
  @Put()
  UpdateUser() {
    return this.userService.updateUser();
  }
  @Delete()
  DeleteUser() {
    return this.userService.deleteUser();
  }
  @Patch()
  UpdateUserStatus() {
    return this.userService.upateUserStatus();
  }

}
