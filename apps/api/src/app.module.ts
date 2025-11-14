import { Module } from '@nestjs/common';
import { PrismaModule, PrismaService } from '@repo/prisma';
import { RoleModule } from './modules/role/role.module';

@Module({
  imports: [PrismaModule, RoleModule],
  controllers: [],
  providers: [PrismaService],
})
export class AppModule {}
