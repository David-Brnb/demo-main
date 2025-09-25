/* eslint-disable prettier/prettier */

import { Module } from "@nestjs/common";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";
import { UserRepository } from "./user.repository";
import { TokenService } from "src/auth/tokens.service";

@Module({
  controllers: [UserController],
  providers: [UserRepository,UserService,TokenService],
  exports: [UserService, UserRepository]
})
export class UserModule {}
