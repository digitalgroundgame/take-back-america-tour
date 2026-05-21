import { makeRouteHandler } from '@keystatic/next/route-handler';
import keystaticConfig from '../../../../keystatic.config';

const keystaticRouteHandler = makeRouteHandler({
  config: keystaticConfig,
});

function getFirstHeaderValue(value: string | null) {
  return value?.split(',')[0]?.trim();
}

function normalizeRequestUrl(request: Request) {
  const url = new URL(request.url);
  const configuredSiteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || process.env.COOLIFY_URL;

  if (configuredSiteUrl) {
    const siteUrl = new URL(configuredSiteUrl);

    url.protocol = siteUrl.protocol;
    url.hostname = siteUrl.hostname;
    url.port = siteUrl.port;

    return new Request(url.toString(), request);
  }

  const forwardedHost =
    getFirstHeaderValue(request.headers.get('x-forwarded-host')) ??
    request.headers.get('host');
  const forwardedProto =
    getFirstHeaderValue(request.headers.get('x-forwarded-proto')) ??
    (forwardedHost?.startsWith('localhost') ||
    forwardedHost?.startsWith('127.0.0.1')
      ? 'http'
      : 'https');

  if (!forwardedHost) return request;

  const forwardedUrl = new URL(`${forwardedProto}://${forwardedHost}`);

  url.protocol = `${forwardedProto}:`;
  url.hostname = forwardedUrl.hostname;
  url.port = forwardedUrl.port;

  if (url.toString() === request.url) return request;

  return new Request(url.toString(), request);
}

export function GET(request: Request) {
  return keystaticRouteHandler.GET(normalizeRequestUrl(request));
}

export function POST(request: Request) {
  return keystaticRouteHandler.POST(normalizeRequestUrl(request));
}
