import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  private users = [
    {
      id: 1,
      name: 'Iron Man',
      password: 'iamironman'
    }, {
      id: 2,
      name: 'Captain America',
      password: 'icantdoitalone'
    }]
  getUsers() {
    return this.users
  }
  createUser() {
    return 'User created successfully';

  }

  updateUser() {
    return 'User updated successfully';
  }

  deleteUser() {
    return 'User deleted successfully'
  }

  upateUserStatus() {
    return 'User status updated successfully'
  }

}
