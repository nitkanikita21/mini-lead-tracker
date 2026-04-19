import { Module, Global } from '@nestjs/common';
import { LeadsModule } from './leads/leads.module.js';
import { CommentsModule } from './comments/comments.module.js';
import { PrismaService } from './prisma.service.js';

@Global()
@Module({
  imports: [LeadsModule, CommentsModule],
  providers: [PrismaService],
})
export class AppModule {}
