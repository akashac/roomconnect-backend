import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../shared/database/prisma.service';

const conversationInclude = {
  listing: {
    select: {
      id: true,
      title: true,
      userId: true,
      images: { take: 1, orderBy: { position: 'asc' as const } },
    },
  },
  user1: { select: { id: true, name: true, profileImage: true } },
  user2: { select: { id: true, name: true, profileImage: true } },
  messages: {
    orderBy: { createdAt: 'asc' as const },
    include: { sender: { select: { id: true, name: true } } },
  },
};

@Injectable()
export class MessagingService {
  constructor(private readonly prisma: PrismaService) {}
  async list(userId: string) {
    const conversations = await this.prisma.conversation.findMany({
      where: { OR: [{ user1Id: userId }, { user2Id: userId }] },
      include: conversationInclude,
      orderBy: { updatedAt: 'desc' },
    });
    return conversations.map((conversation) => ({
      ...conversation,
      unreadCount: conversation.messages.filter(
        (message) => message.senderId !== userId && !message.readAt,
      ).length,
    }));
  }
  unreadCount(userId: string) {
    return this.prisma.message.count({
      where: {
        senderId: { not: userId },
        readAt: null,
        conversation: { OR: [{ user1Id: userId }, { user2Id: userId }] },
      },
    });
  }
  async markRead(userId: string, conversationId: string) {
    await this.assertMember(userId, conversationId);
    return this.prisma.message.updateMany({
      where: { conversationId, senderId: { not: userId }, readAt: null },
      data: { readAt: new Date() },
    });
  }
  async start(userId: string, listingId: string) {
    const listing = await this.prisma.listing.findUniqueOrThrow({
      where: { id: listingId },
      select: { userId: true },
    });
    if (listing.userId === userId)
      throw new ForbiddenException('You cannot contact yourself');
    return this.prisma.conversation.upsert({
      where: {
        listingId_user1Id_user2Id: {
          listingId,
          user1Id: userId,
          user2Id: listing.userId,
        },
      },
      update: {},
      create: { listingId, user1Id: userId, user2Id: listing.userId },
      include: conversationInclude,
    });
  }
  async send(userId: string, conversationId: string, content: string) {
    const conversation = await this.assertMember(userId, conversationId);
    const recipientId =
      conversation.user1Id === userId
        ? conversation.user2Id
        : conversation.user1Id;
    await this.prisma.conversation.update({
      where: { id: conversationId },
      data: { updatedAt: new Date() },
    });
    return this.prisma.message
      .create({
        data: { conversationId, senderId: userId, content },
        include: { sender: { select: { id: true, name: true } } },
      })
      .then((message) => ({ ...message, recipientId }));
  }
  private async assertMember(userId: string, conversationId: string) {
    const conversation = await this.prisma.conversation.findUniqueOrThrow({
      where: { id: conversationId },
    });
    if (conversation.user1Id !== userId && conversation.user2Id !== userId)
      throw new ForbiddenException('Not part of this conversation');
    return conversation;
  }
}
