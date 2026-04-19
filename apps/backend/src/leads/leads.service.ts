import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { CreateLeadDto } from './dto/create-lead.dto.js';
import { UpdateLeadDto } from './dto/update-lead.dto.js';
import {
  PaginationQueryDto,
  LeadStatus,
  SortField,
  SortOrder,
} from '../common/dto/pagination.query.dto.js';
import { Prisma } from '@prisma/client';
import { nanoid } from 'nanoid';

export interface LeadListResponse {
  data: any[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

@Injectable()
export class LeadsService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: PaginationQueryDto): Promise<LeadListResponse> {
    const {
      page = 1,
      limit = 10,
      status,
      q,
      sort = SortField.createdAt,
      order = SortOrder.desc,
    } = query;

    const where: Prisma.LeadWhereInput = {};

    if (status) {
      where.status = status;
    }

    if (q) {
      where.OR = [
        { name: { contains: q } },
        { email: { contains: q } },
        { company: { contains: q } },
      ];
    }

    const orderBy: Prisma.LeadOrderByWithRelationInput = {
      [sort]: order,
    };

    const [data, total] = await Promise.all([
      this.prisma.lead.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.lead.count({ where }),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string) {
    const lead = await this.prisma.lead.findUnique({ where: { id } });
    if (!lead) {
      throw new NotFoundException(`Lead with ID ${id} not found`);
    }
    return lead;
  }

  async create(data: CreateLeadDto) {
    const id = nanoid(6);
    return this.prisma.lead.create({
      data: {
        id,
        name: data.name,
        email: data.email ?? null,
        company: data.company ?? null,
        status: data.status ?? LeadStatus.NEW,
        value: data.value ?? null,
        notes: data.notes ?? null,
      },
    });
  }

  async update(id: string, data: UpdateLeadDto) {
    await this.findOne(id);
    const updateData: Prisma.LeadUpdateInput = {};
    if (data.name !== undefined) updateData.name = data.name;
    if (data.email !== undefined) updateData.email = data.email;
    if (data.company !== undefined) updateData.company = data.company;
    if (data.status !== undefined) updateData.status = data.status;
    if (data.value !== undefined) updateData.value = data.value;
    if (data.notes !== undefined) updateData.notes = data.notes;

    return this.prisma.lead.update({
      where: { id },
      data: updateData,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.lead.delete({ where: { id } });
  }
}
