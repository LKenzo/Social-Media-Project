import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards, Req } from '@nestjs/common';
import { SearchService } from './search.service';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('Search')
@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @UseGuards(AuthGuard('jwt'))
  @Get()
  @ApiOperation({})
  @ApiQuery({name: 'target'})
  async search(@Query('target') target: string, @Req() req) {
    const userID = req.user.UserID
    return this.searchService.searchContent(target, userID)
  }
}
