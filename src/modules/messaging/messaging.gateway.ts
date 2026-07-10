import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { MessagingService } from './messaging.service';

interface SocketUser {
  sub: string;
  email: string;
}
interface SendPayload {
  conversationId: string;
  content: string;
}

@WebSocketGateway({ cors: { origin: true, credentials: true } })
export class MessagingGateway implements OnGatewayConnection {
  @WebSocketServer() server: Server;
  constructor(
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    private readonly messaging: MessagingService,
  ) {}

  async handleConnection(client: Socket) {
    try {
      const token = client.handshake.auth.token as string | undefined;
      if (!token) throw new Error('Missing token');
      const user = await this.jwt.verifyAsync<SocketUser>(token, {
        secret: this.config.getOrThrow<string>('JWT_SECRET'),
      });
      (client.data as { userId?: string }).userId = user.sub;
      await client.join(`user:${user.sub}`);
    } catch {
      client.disconnect();
    }
  }

  @SubscribeMessage('send_message')
  async send(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: SendPayload,
  ) {
    const userId = (client.data as { userId?: string }).userId;
    if (!userId) return;
    const message = await this.messaging.send(
      userId,
      payload.conversationId,
      payload.content.trim(),
    );
    this.server.to(`user:${message.recipientId}`).emit('new_message', message);
    client.emit('message_sent', message);
    return { ok: true };
  }

  @SubscribeMessage('mark_read')
  async markRead(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: { conversationId: string },
  ) {
    const userId = (client.data as { userId?: string }).userId;
    if (!userId) return;
    await this.messaging.markRead(userId, payload.conversationId);
    client.emit('messages_read', payload);
  }
}
