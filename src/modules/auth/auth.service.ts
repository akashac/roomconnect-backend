import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { compare, hash } from 'bcrypt';
import { PrismaService } from '../../shared/database/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  async register(dto: RegisterDto) {
    const { password, ...profile } = dto;
    if (
      await this.prisma.user.findUnique({
        where: { email: dto.email.toLowerCase() },
      })
    )
      throw new ConflictException('An account with this email already exists');
    const user = await this.prisma.user.create({
      data: {
        ...profile,
        email: dto.email.toLowerCase(),
        name: `${dto.firstName} ${dto.lastName}`,
        passwordHash: await hash(password, 12),
      },
    });
    return this.session(user.id, user.email, user.name);
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email.toLowerCase() },
    });
    if (!user || !(await compare(dto.password, user.passwordHash)))
      throw new UnauthorizedException('Invalid email or password');
    return this.session(user.id, user.email, user.name);
  }

  private async session(id: string, email: string, name: string) {
    const accessToken = await this.jwt.signAsync(
      { sub: id, email },
      { secret: this.config.getOrThrow<string>('JWT_SECRET'), expiresIn: '7d' },
    );
    return { accessToken, user: { id, email, name } };
  }
}
