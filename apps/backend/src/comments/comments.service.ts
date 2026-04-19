import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { CreateCommentDto } from './dto/create-comment.dto.js';
import { LeadsService } from '../leads/leads.service.js';

@Injectable()
export class CommentsService {
  constructor(
    private prisma: PrismaService,
    private leadsService: LeadsService,
  ) {}

  async findAllByLead(leadId: string) {
    await this.leadsService.findOne(leadId);
    return this.prisma.comment.findMany({
      where: { leadId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(leadId: string, data: CreateCommentDto) {
    await this.leadsService.findOne(leadId);
    return this.prisma.comment.create({
      data: {
        id: crypto.randomUUID(),
        leadId,
        text: data.text,
      },
    });
  }
}
