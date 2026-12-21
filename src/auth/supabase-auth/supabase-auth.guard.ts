import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Request } from 'express';
import { createRemoteJWKSet, jwtVerify, type JWTPayload } from 'jose';

interface AuthenticatedRequest extends Request {
  user?: JWTPayload;
}

@Injectable()
export class SupabaseAuthGuard implements CanActivate {
  private readonly issuer: string;
  private readonly jwks: ReturnType<typeof createRemoteJWKSet>;

  constructor(configService: ConfigService) {
    const projectUrl = configService.getOrThrow<string>('SUPABASE_URL');
    this.issuer = new URL('/auth/v1', projectUrl).href;
    this.jwks = createRemoteJWKSet(
      new URL(`${this.issuer}/.well-known/jwks.json`),
    );
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = /^Bearer[ \t]+(\S+)$/i.exec(
      request.headers.authorization ?? '',
    )?.[1];
    if (!token) {
      throw new UnauthorizedException('No token provided');
    }

    try {
      const { payload } = await jwtVerify(token, this.jwks, {
        algorithms: ['ES256', 'RS256'],
        issuer: this.issuer,
        audience: 'authenticated',
        requiredClaims: ['exp', 'sub'],
      });
      request.user = payload;
      return true;
    } catch {
      throw new UnauthorizedException('Invalid Token');
    }
  }
}
