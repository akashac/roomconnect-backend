import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AuthUser } from '../auth/jwt.strategy';
import { CreateListingDto } from './dto/create-listing.dto';
import { ListListingsDto } from './dto/list-listings.dto';
import { UpdateListingDto } from './dto/update-listing.dto';
import { ListingsService } from './listings.service';

@ApiTags('listings')
@Controller('listings')
export class ListingsController {
  constructor(private readonly listings: ListingsService) {}
  @Get() list(@Query() query: ListListingsDto) {
    return this.listings.list(query);
  }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Get('mine') mine(
    @CurrentUser() user: AuthUser,
  ) {
    return this.listings.mine(user.id);
  }
  @Get(':id') find(@Param('id') id: string) {
    return this.listings.find(id);
  }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Post() create(
    @CurrentUser() user: AuthUser,
    @Body() dto: CreateListingDto,
  ) {
    return this.listings.create(user.id, dto);
  }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Patch(':id') update(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: UpdateListingDto,
  ) {
    return this.listings.update(user.id, id, dto);
  }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Delete(':id') remove(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
  ) {
    return this.listings.remove(user.id, id);
  }
}
