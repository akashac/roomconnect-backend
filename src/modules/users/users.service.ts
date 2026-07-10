import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../shared/database/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

const publicUser = {
  id: true,
  firstName: true,
  lastName: true,
  name: true,
  email: true,
  phone: true,
  city: true,
  country: true,
  about: true,
  organization: true,
  jobTitle: true,
  profileImage: true,
  userType: true,
  preferredCity: true,
  maximumBudget: true,
  preferredMoveIn: true,
  preferredType: true,
  verificationStatus: true,
  createdAt: true,
} as const;

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}
  me(id: string) {
    return this.prisma.user.findUniqueOrThrow({
      where: { id },
      select: publicUser,
    });
  }
  profile(id: string) {
    return this.prisma.user.findUniqueOrThrow({
      where: { id },
      select: publicUser,
    });
  }
  async update(id: string, dto: UpdateProfileDto) {
    const current = await this.prisma.user.findUniqueOrThrow({
      where: { id },
      select: { firstName: true, lastName: true },
    });
    const data = {
      ...dto,
      maximumBudget: dto.maximumBudget,
      preferredMoveIn: dto.preferredMoveIn
        ? new Date(dto.preferredMoveIn)
        : undefined,
      name: `${dto.firstName ?? current.firstName} ${dto.lastName ?? current.lastName}`,
    };
    return this.prisma.user.update({ where: { id }, data, select: publicUser });
  }
}
