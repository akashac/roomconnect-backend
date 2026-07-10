import { Body, Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AuthUser } from '../auth/jwt.strategy';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UsersService } from './users.service';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}
  @Get(':id') profile(@Param('id') id: string) {
    return this.users.profile(id);
  }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Get() me(
    @CurrentUser() user: AuthUser,
  ) {
    return this.users.me(user.id);
  }
  @ApiBearerAuth() @UseGuards(JwtAuthGuard) @Patch() update(
    @CurrentUser() user: AuthUser,
    @Body() dto: UpdateProfileDto,
  ) {
    return this.users.update(user.id, dto);
  }
}
