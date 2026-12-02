import { desktopOS } from '@/lib/desktop-download';
import { loadMinacoProductCatalog } from '@/lib/minaco-product-catalog';
import { renderLanding } from '@/lib/landing/render';
import { loadMarketingAccount } from '@/lib/marketing/account';

export const dynamic = 'force-dynamic';
// A standalone marketing document keeps the approved design isolated from legacy app CSS.
// Clerk middleware and all existing account, checkout and legal routes remain in place.
export async function GET(request: Request) {
  const [catalog, account] = await Promise.all([loadMinacoProductCatalog(), loadMarketingAccount()]);
  return new Response(renderLanding(catalog, undefined, account, desktopOS(request.headers)), {
    headers: {
      'Content-Type':'text/html; charset=utf-8',
      'Cache-Control':'private, no-store',
      'Accept-CH':'Sec-CH-UA-Platform, Sec-CH-UA-Arch',
      Vary:'User-Agent, Sec-CH-UA-Platform, Sec-CH-UA-Arch',
    },
  });
}
