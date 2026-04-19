import { Module } from '@nestjs/common';
import { CommentsService } from './comments.service.js';
import { CommentsController } from './comments.controller.js';
import { LeadsModule } from '../leads/leads.module.js';

@Module({
  imports: [LeadsModule],
  controllers: [CommentsController],
  providers: [CommentsService],
})
export class CommentsModule {}
