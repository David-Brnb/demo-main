import { Controller, Get, Post, Put, Body } from '@nestjs/common';
import { UserDto } from 'src/users/user.service';
import { AdminService } from './admin.service';
import { UpdateUserDto } from 'src/users/user.controller';
import { ApiTags, ApiResponse, ApiBody, getSchemaPath } from '@nestjs/swagger';

@ApiTags('admin')
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @ApiResponse({ status: 200, description: 'Usuario actualizado correctamente.' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado.' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        userDto: { $ref: getSchemaPath(UpdateUserDto) },
      },
    },
  })
  @Put('user/id')
  updateUser(
    @Body('id') id: number,
    @Body() userDto: UpdateUserDto,
  ): Promise<UserDto | void> {
    return this.adminService.updateUser(id, userDto);
  }

  @ApiResponse({ status: 200, description: 'Usuario encontrado.' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado.' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
      },
    },
  })
  @Post('user/id')
  findById(@Body('id') id: number): Promise<UserDto | void> {
    return this.adminService.findById(id);
  }

  @ApiResponse({
    status: 200,
    description: 'Lista de usuarios devuelta correctamente.',
    type: [UserDto],
  })
  @Get('users')
  async findAll(): Promise<UserDto[]> {
    return this.adminService.findAll();
  }
}
