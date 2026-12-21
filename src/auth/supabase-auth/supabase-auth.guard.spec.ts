import type { ExecutionContext } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { exportJWK, generateKeyPair, SignJWT } from 'jose';
import { SupabaseAuthGuard } from './supabase-auth.guard.js';

describe('SupabaseAuthGuard', () => {
  const projectUrl = 'https://project.example';
  const issuer = `${projectUrl}/auth/v1`;
  const keyId = 'test-key';
  let keyPair: Awaited<ReturnType<typeof generateKeyPair>>;
  let guard: SupabaseAuthGuard;

  beforeAll(async () => {
    keyPair = await generateKeyPair('ES256');
  });

  beforeEach(async () => {
    const publicKey = await exportJWK(keyPair.publicKey);
    vi.stubGlobal(
      'fetch',
      vi.fn(async () =>
        Response.json({
          keys: [{ ...publicKey, kid: keyId, alg: 'ES256' }],
        }),
      ),
    );
    guard = new SupabaseAuthGuard(
      new ConfigService({ SUPABASE_URL: projectUrl }),
    );
  });

  afterEach(() => vi.unstubAllGlobals());

  function tokenFor(iss = issuer, aud = 'authenticated', exp = '5m') {
    return new SignJWT({})
      .setProtectedHeader({ alg: 'ES256', kid: keyId })
      .setIssuer(iss)
      .setAudience(aud)
      .setSubject('user-id')
      .setExpirationTime(exp)
      .sign(keyPair.privateKey);
  }

  function requestContext(token: string) {
    const request = {
      headers: { authorization: `Bearer ${token}` },
      user: undefined,
    };
    const context = {
      switchToHttp: () => ({ getRequest: () => request }),
    } as ExecutionContext;
    return { request, context };
  }

  it('verifies a signed token with the project public key and attaches its claims', async () => {
    const { request, context } = requestContext(await tokenFor());

    await expect(guard.canActivate(context)).resolves.toBe(true);
    expect(request.user).toMatchObject({ sub: 'user-id' });
    expect(fetch).toHaveBeenCalledWith(
      `${issuer}/.well-known/jwks.json`,
      expect.anything(),
    );
  });

  it.each([
    ['another issuer', 'https://other.example/auth/v1', 'authenticated', '5m'],
    ['another audience', issuer, 'anon', '5m'],
    ['expired', issuer, 'authenticated', '5m ago'],
  ])('rejects a token that is %s', async (_case, iss, aud, exp) => {
    const { context } = requestContext(await tokenFor(iss, aud, exp));

    await expect(guard.canActivate(context)).rejects.toThrow('Invalid Token');
  });

  it('rejects a token whose signature uses a different key', async () => {
    const otherKey = await generateKeyPair('ES256');
    const token = await new SignJWT({})
      .setProtectedHeader({ alg: 'ES256', kid: keyId })
      .setIssuer(issuer)
      .setAudience('authenticated')
      .setSubject('user-id')
      .setExpirationTime('5m')
      .sign(otherKey.privateKey);
    const { context } = requestContext(token);

    await expect(guard.canActivate(context)).rejects.toThrow('Invalid Token');
  });
});
