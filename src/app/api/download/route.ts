import { loadMinacoProductCatalog } from '@/lib/minaco-product-catalog';
import { recordDesktopDownload } from '@/lib/analytics/posthog';
import { downloadPlatform } from '@/lib/desktop-download';
import type { NextRequest } from 'next/server';
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const platform = downloadPlatform(request.nextUrl.searchParams, request.headers);
  if (!platform) return new Response(null, {status: 302, headers: {Location: '/download', 'Cache-Control':'no-store'}});
  const catalog = await loadMinacoProductCatalog();
  const release = catalog.releases?.find((item) => item.platform === platform)
    || (catalog.release?.platform === platform ? catalog.release : null);
  if (!release) return new Response('The requested download is temporarily unavailable. Please try again shortly.', {
    status:503,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store','Retry-After':'30'},
  });
  const target = new URL(release.url);
  if(target.protocol !== 'https:' || target.username || target.password || target.origin !== 'https://downloads.minaco.ai' || !target.pathname.startsWith('/releases/') || !target.pathname.toLowerCase().endsWith(platform === 'win32-x64' ? '.exe' : '.dmg')) {
    return new Response('The requested download is temporarily unavailable.',{status:503,headers:{'Cache-Control':'no-store'}});
  }
  const anonymousId = request.cookies.get('minaco_ph_id')?.value;
  if (anonymousId) await recordDesktopDownload(anonymousId, release);
  return new Response(null,{status:302,headers:{
    Location:target.href,
    'Cache-Control':'no-store',
    'Accept-CH':'Sec-CH-UA-Platform, Sec-CH-UA-Arch',
    Vary:'User-Agent, Sec-CH-UA-Platform, Sec-CH-UA-Arch',
  }});
}
