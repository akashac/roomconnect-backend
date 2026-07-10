import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../shared/database/prisma.service';

@Injectable()
export class FavoritesService {
  constructor(private readonly prisma: PrismaService) {}
  list(userId: string) {
    return this.prisma.favorite.findMany({
      where: { userId },
      include: {
        listing: {
          include: {
            images: { orderBy: { position: 'asc' } },
            user: {
              select: {
                id: true,
                name: true,
                profileImage: true,
                verificationStatus: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
  add(userId: string, listingId: string) {
    return this.prisma.favorite.upsert({
      where: { userId_listingId: { userId, listingId } },
      update: {},
      create: { userId, listingId },
    });
  }
  remove(userId: string, listingId: string) {
    return this.prisma.favorite.delete({
      where: { userId_listingId: { userId, listingId } },
    });
  }
}
