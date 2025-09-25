/* eslint-disable prettier/prettier */

import { Body, Controller, Post, Put, Req } from "@nestjs/common";
import { UserDto, UserService } from "./user.service";
import { ApiBearerAuth, ApiProperty, ApiResponse, ApiExtraModels } from "@nestjs/swagger";
import { JwtAuthGuard } from "src/common/guards/jwt-auth.guard";
import { UseGuards } from "@nestjs/common";
import type { AuthenticatedRequest } from "src/common/interfaces/authenticated-request";

export class CreateUserDto{
    @ApiProperty({ example: 'suario@gmail.com', description: 'Email del usuario' })
    email: string;

    @ApiProperty({ example: 'Usuario', description: 'Nombre del usuario' })
    name: string;

    @ApiProperty({ example: 'password123', description: 'Contraseña del usuario', required: false })
    password: string;
}

export class UpdateUserDto{
    @ApiProperty({ example: 'usuario@gmail.com', description: 'Email del usuario' })
    email?: string;

    @ApiProperty({ example: 'Usuario', description: 'Nombre del usuario' })
    name?: string;

    @ApiProperty({ example: 'password123', description: 'Contraseña del usuario', required: false })
    password?: string;
}


@Controller("users")
export class UserController{
    constructor(private readonly userService: UserService) {}

    @ApiResponse({ status: 201, description: 'Usuario creado exitosamente.'})
    @ApiResponse({ status: 500, description: 'Error interno del servidor.' })
    @Post()
    async registerUser(@Body() userDto: CreateUserDto): Promise<UserDto|void> {
        return this.userService.registerUser(userDto.email, userDto.name, userDto.password);
    }

    @ApiResponse({ status: 200, description: 'Usuario actualizado exitosamente.'})
    @ApiResponse({ status: 401, description: 'No autorizado.'})
    @ApiResponse({ status: 404, description: 'Usuario no encontrado.'})
    @ApiResponse({ status: 500, description: 'Error interno del servidor.' })
    @Put()
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    async updateUser(@Body() userDto: UpdateUserDto, @Req() req: AuthenticatedRequest): Promise<UserDto|void> {
        return this.userService.updateUser(userDto, req.user.profile);
    }

}
