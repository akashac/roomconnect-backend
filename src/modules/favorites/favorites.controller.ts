import {
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AuthUser } from '../auth/jwt.strategy';
import { FavoritesService } from './favorites.service';

@ApiTags('favorites')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('favorites')
export class FavoritesController {
  constructor(private readonly favorites: FavoritesService) {}
  @Get() list(@CurrentUser() user: AuthUser) {
    return this.favorites.list(user.id);
  }
  @Post(':listingId') add(
    @CurrentUser() user: AuthUser,
    @Param('listingId') id: string,
  ) {
    return this.favorites.add(user.id, id);
  }
  @Delete(':listingId') remove(
    @CurrentUser() user: AuthUser,
    @Param('listingId') id: string,
  ) {
    return this.favorites.remove(user.id, id);
  }
}
