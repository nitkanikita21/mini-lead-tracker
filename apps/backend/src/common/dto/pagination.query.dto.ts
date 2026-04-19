import * as classValidator from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export enum LeadStatus {
  NEW = 'NEW',
  CONTACTED = 'CONTACTED',
  IN_PROGRESS = 'IN_PROGRESS',
  WON = 'WON',
  LOST = 'LOST',
}

export enum SortField {
  createdAt = 'createdAt',
  updatedAt = 'updatedAt',
}

export enum SortOrder {
  asc = 'asc',
  desc = 'desc',
}

export class PaginationQueryDto {
  @ApiPropertyOptional({ default: 1 })
  @classValidator.IsOptional()
  @Type(() => Number)
  @classValidator.IsInt()
  @classValidator.Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ default: 10 })
  @classValidator.IsOptional()
  @Type(() => Number)
  @classValidator.IsInt()
  @classValidator.Min(1)
  @classValidator.Max(100)
  limit?: number = 10;

  @ApiPropertyOptional({ enum: LeadStatus })
  @classValidator.IsOptional()
  @classValidator.IsEnum(LeadStatus)
  status?: LeadStatus;

  @ApiPropertyOptional()
  @classValidator.IsOptional()
  @classValidator.IsString()
  @classValidator.MinLength(1)
  q?: string;

  @ApiPropertyOptional({ enum: SortField, default: 'createdAt' })
  @classValidator.IsOptional()
  @classValidator.IsEnum(SortField)
  sort?: SortField = SortField.createdAt;

  @ApiPropertyOptional({ enum: SortOrder, default: 'desc' })
  @classValidator.IsOptional()
  @classValidator.IsEnum(SortOrder)
  order?: SortOrder = SortOrder.desc;
}
