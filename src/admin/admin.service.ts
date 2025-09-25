import { Injectable } from '@nestjs/common';
import { UpdateUserDto } from 'src/users/user.controller';
import { UserRepository } from 'src/users/user.repository';
import { UserDto } from 'src/users/user.service';
import { sha256 } from 'src/util/crypto/hash.util';

@Injectable()
export class AdminService {
    constructor(private readonly userRepository: UserRepository) {}

    async updateUser(id:number, userDto: UpdateUserDto): Promise <UserDto|void> {
        const currentUser = await this.userRepository.findById(id);

        const email = userDto.email ?? currentUser.email;
        const name = userDto.name ?? currentUser.name;
        const password = userDto.password ? sha256(userDto.password) : currentUser.password_hash;

        console.log("Updating user:", {id, email, name, password});

        return await this.userRepository.updateUser(id, email, name, password);
    }

    async findById(id:number):Promise<UserDto|void>{
        return this.userRepository.findById(id);
    }

    async findAll():Promise<UserDto[]>{
        return this.userRepository.findAll();
    }
}
