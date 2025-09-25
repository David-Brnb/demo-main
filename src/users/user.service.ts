/* eslint-disable prettier/prettier */

import { Injectable, UnauthorizedException } from "@nestjs/common";
import { User, UserRepository } from "./user.repository";
import { sha256 } from "src/util/crypto/hash.util";
import { UpdateUserDto } from "./user.controller";
import { UserProfile } from "src/auth/tokens.service";

export class UserDto{
    email: string;
    name: string;
}

@Injectable()
export class UserService {
    constructor(private readonly userRepository: UserRepository) {}

    async registerUser(email:string, name:string, password:string):Promise<UserDto|void>{
        console.log("Aqui hacemos el hash del password")
        const hashedPassword = sha256(password);
        return this.userRepository.registerUser(email, name, hashedPassword);
    }

    async login(email:string, password:string):Promise<User>{
        const user= await this.userRepository.findByEmail(email);
        if(!user) throw Error("Usuario no encontrado");
        if(user.password_hash !== sha256(password)){
            throw new UnauthorizedException("Contraseña incorrecta");
        }
        return user;
    }

    async findById(id:number):Promise<User>{
        return this.userRepository.findById(id);
    }

    async updateUser(userDto: UpdateUserDto, profile: UserProfile):Promise<UserDto|void>{
        const currentUser = await this.userRepository.findById(Number(profile.id));

        const id = Number(profile.id);
        const password = userDto.password ? sha256(userDto.password) : currentUser.password_hash;
        const email = userDto.email ?? currentUser.email;
        const name = userDto.name ?? currentUser.name;

        return this.userRepository.updateUser(id, email, name, password);
    }

}
