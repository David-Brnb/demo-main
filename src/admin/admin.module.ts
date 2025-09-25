import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { TokenService } from 'src/auth/tokens.service';
import { UserRepository } from 'src/users/user.repository';

@Module({
  controllers: [AdminController],
  providers: [AdminService, TokenService, UserRepository]
})
export class AdminModule {}
