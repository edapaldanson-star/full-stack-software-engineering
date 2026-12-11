
import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';

import { CommunitiesService } from './communities.service';
import { CreateCommunityDto } from './dto/create-community.dto';
import { AddMemberDto } from './dto/add-member.dto';
import { ParseObjectIdPipe } from '../../common/pipes/parse-object-id.pipe';

@Controller('api/communities')
export class CommunitiesController {
  constructor(
    private readonly communitiesService: CommunitiesService,
  ) {}

  @Get()
  findAll(@Query('search') search?: string) {
    return this.communitiesService.findAll(search);
  }

  @Get(':id')
  findOne(
    @Param('id', ParseObjectIdPipe) id: string,
  ) {
    return this.communitiesService.findOne(id);
  }

  @Post()
  create(@Body() data: CreateCommunityDto) {
    return this.communitiesService.create(data);
  }

  @Post(':id/members')
  addMember(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() data: AddMemberDto,
  ) {
    return this.communitiesService.addMember(id, data);
  }
}
