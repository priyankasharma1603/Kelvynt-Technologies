import { revalidatePath, revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { ensureDatabaseConnectedAndSeeded } from '@/server/src/config/db';
import { getEmbeddedExpressUrl } from '@/server/src/embedded';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function resolveBackendBaseUrl(targetPath: string): Promise<string> {
  const configured = process.env.EXPRESS_API_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }

  if (targetPath !== 'health') {
    await ensureDatabaseConnectedAndSeeded();
  }
  return getEmbeddedExpressUrl();
}

async function proxyRequest(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
): Promise<NextResponse> {
  const { path } = await context.params;
  const targetPath = path.join('/');
  const search = request.nextUrl.search || '';

  const forwardHeaders = new Headers();
  const contentType = request.headers.get('content-type');
  if (contentType) forwardHeaders.set('content-type', contentType);
  const cookie = request.headers.get('cookie');
  if (cookie) forwardHeaders.set('cookie', cookie);
  const authorization = request.headers.get('authorization');
  if (authorization) forwardHeaders.set('authorization', authorization);
  const origin = request.headers.get('origin');
  if (origin) forwardHeaders.set('origin', origin);

  const clientIp =
    request.headers.get('x-forwarded-for') ||
    request.headers.get('x-nf-client-connection-ip') ||
    request.headers.get('x-real-ip');
  if (clientIp) forwardHeaders.set('x-forwarded-for', clientIp);

  const method = request.method.toUpperCase();
  const hasBody = method !== 'GET' && method !== 'HEAD';
  const bodyBuffer = hasBody ? await request.arrayBuffer() : undefined;

  try {
    const baseUrl = await resolveBackendBaseUrl(targetPath);
    const targetUrl = `${baseUrl}/api/v1/${targetPath}${search}`;

    const upstream = await fetch(targetUrl, {
      method,
      headers: forwardHeaders,
      body: bodyBuffer,
      cache: 'no-store',
    });

    const responseHeaders = new Headers();
    const resContentType = upstream.headers.get('content-type');
    if (resContentType) responseHeaders.set('content-type', resContentType);
    const resDisposition = upstream.headers.get('content-disposition');
    if (resDisposition) responseHeaders.set('content-disposition', resDisposition);

    // Forward Set-Cookie headers cleanly
    const setCookies =
      typeof upstream.headers.getSetCookie === 'function'
        ? upstream.headers.getSetCookie()
        : upstream.headers.get('set-cookie')
          ? [upstream.headers.get('set-cookie') as string]
          : [];
    for (const sc of setCookies) {
      responseHeaders.append('set-cookie', sc);
    }

    // Revalidate public Next.js cache automatically after successful admin content/settings writes
    if (
      upstream.ok &&
      hasBody &&
      path[0] === 'admin' &&
      path[1] !== 'enquiries'
    ) {
      try {
        revalidateTag('cms');
        revalidatePath('/', 'layout');
      } catch {
        // Ignore revalidation errors in non-standard contexts
      }
    }

    const resData = await upstream.arrayBuffer();
    return new NextResponse(resData, {
      status: upstream.status,
      headers: responseHeaders,
    });
  } catch (err) {
    console.error('[API Proxy] Backend corporate API error:', err);
    return NextResponse.json(
      {
        error:
          'The backend corporate API service is currently unavailable. Please verify database and server configuration.',
      },
      { status: 503 }
    );
  }
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PUT = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;
