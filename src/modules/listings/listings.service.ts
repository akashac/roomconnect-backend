import { ForbiddenException, Injectable } from '@nestjs/common';
import { Prisma, ListingStatus } from '@prisma/client';
import { PrismaService } from '../../shared/database/prisma.service';
import { CreateListingDto } from './dto/create-listing.dto';
import { ListListingsDto } from './dto/list-listings.dto';
import { UpdateListingDto } from './dto/update-listing.dto';

const include = {
  images: { orderBy: { position: 'asc' as const } },
  user: {
    select: {
      id: true,
      name: true,
      profileImage: true,
      verificationStatus: true,
      createdAt: true,
    },
  },
  _count: { select: { favorites: true } },
};

@Injectable()
export class ListingsService {
  constructor(private readonly prisma: PrismaService) {}
  async list(query: ListListingsDto) {
    await this.prisma.listing.updateMany({
      where: { status: ListingStatus.ACTIVE, expiresAt: { lt: new Date() } },
      data: { status: ListingStatus.EXPIRED },
    });
    const where: Prisma.ListingWhereInput = {
      status: ListingStatus.ACTIVE,
      city: query.city
        ? { contains: query.city, mode: 'insensitive' }
        : undefined,
      area: query.area
        ? { contains: query.area, mode: 'insensitive' }
        : undefined,
      intent: query.intent,
      accommodationType: query.accommodationType,
      rent: { gte: query.minRent, lte: query.maxRent },
      furnished: query.furnished,
      registrationAvailable: query.registrationAvailable,
      availableFrom: query.availableBy
        ? { lte: new Date(query.availableBy) }
        : undefined,
      OR: query.search
        ? [
            { title: { contains: query.search, mode: 'insensitive' } },
            { description: { contains: query.search, mode: 'insensitive' } },
          ]
        : undefined,
    };
    const orderBy: Prisma.ListingOrderByWithRelationInput =
      query.sort === 'price_asc' ? { rent: 'asc' } : { createdAt: 'desc' };
    return this.prisma.listing.findMany({ where, include, orderBy });
  }
  find(id: string) {
    return this.prisma.listing.findUniqueOrThrow({ where: { id }, include });
  }
  mine(userId: string) {
    return this.prisma.listing.findMany({
      where: { userId, status: { not: ListingStatus.REMOVED } },
      include,
      orderBy: { updatedAt: 'desc' },
    });
  }
  create(userId: string, dto: CreateListingDto) {
    const { images = [], ...data } = dto;
    return this.prisma.listing.create({
      data: {
        ...data,
        userId,
        availableFrom: new Date(data.availableFrom),
        expiresAt: new Date(Date.now() + 30 * 86400000),
        images: {
          create: images.map((imageUrl, position) => ({ imageUrl, position })),
        },
      },
      include,
    });
  }
  async update(userId: string, id: string, dto: UpdateListingDto) {
    await this.assertOwner(userId, id);
    const { images, availableFrom, ...data } = dto;
    return this.prisma.listing.update({
      where: { id },
      data: {
        ...data,
        availableFrom: availableFrom ? new Date(availableFrom) : undefined,
        images: images
          ? {
              deleteMany: {},
              create: images.map((imageUrl, position) => ({
                imageUrl,
                position,
              })),
            }
          : undefined,
      },
      include,
    });
  }
  async remove(userId: string, id: string) {
    await this.assertOwner(userId, id);
    return this.prisma.listing.update({
      where: { id },
      data: { status: ListingStatus.REMOVED },
    });
  }
  private async assertOwner(userId: string, id: string) {
    const listing = await this.prisma.listing.findUniqueOrThrow({
      where: { id },
      select: { userId: true },
    });
    if (listing.userId !== userId)
      throw new ForbiddenException('You do not own this listing');
  }
}
