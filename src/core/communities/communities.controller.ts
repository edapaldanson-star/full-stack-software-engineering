import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Post,
  Query,
} from '@nestjs/common';

import { CommunitiesService } from './communities.service';
import { Community } from './community.interface';

@Controller('api/communities')
export class CommunitiesController {
  constructor(
  @Inject(CommunitiesService)
  private readonly communitiesService: CommunitiesService,
) {}

  @Get()
  findAll(@Query('search') search?: string): Community[] {
    return this.communitiesService.findAll(search);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Community {
    return this.communitiesService.findOne(id);
  }

  @Post()
  create(
    @Body()
    data: {
      name: string;
      description: string;
      type: string;
    },
  ): Community {
    if (
      !data ||
      typeof data.name !== 'string' ||
      !data.name.trim() ||
      typeof data.description !== 'string' ||
      !data.description.trim() ||
      typeof data.type !== 'string' ||
      !data.type.trim()
    ) {
      throw new BadRequestException(
        'name, description, and type are required',
      );
    }

    return this.communitiesService.create({
      name: data.name.trim(),
      description: data.description.trim(),
      type: data.type.trim(),
    });
  }
}
