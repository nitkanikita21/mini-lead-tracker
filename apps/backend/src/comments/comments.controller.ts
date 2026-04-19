import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { CommentsService } from './comments.service.js';
import { CreateCommentDto } from './dto/create-comment.dto.js';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';

@ApiTags('Comments')
@Controller('api/leads/:leadId/comments')
@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all comments for a lead' })
  @ApiParam({ name: 'leadId', description: 'Lead ID' })
  @ApiResponse({ status: 404, description: 'Lead not found' })
  findAll(@Param('leadId') leadId: string) {
    return this.commentsService.findAllByLead(leadId);
  }

  @Post()
  @ApiOperation({ summary: 'Create new comment for a lead' })
  @ApiParam({ name: 'leadId', description: 'Lead ID' })
  @ApiResponse({ status: 201, description: 'Comment created' })
  @ApiResponse({ status: 404, description: 'Lead not found' })
  create(
    @Param('leadId') leadId: string,
    @Body() createCommentDto: CreateCommentDto,
  ) {
    return this.commentsService.create(leadId, createCommentDto);
  }
}
