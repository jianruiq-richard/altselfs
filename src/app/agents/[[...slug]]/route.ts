import { loadMinacoProductCatalog } from '@/lib/minaco-product-catalog';
import { loadMarketingAccount } from '@/lib/marketing/account';
import { renderAgentDirectory, renderAgentPage } from '@/lib/marketing/render';
import { featuredAgents } from '@/lib/marketing/content';

export const dynamic = 'force-dynamic';

export async function GET(_request: Request, context: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await context.params;
  if (slug.length === 1 && slug[0] === 'gemini-cli') {
    return Response.redirect(new URL('/agents/antigravity', _request.url), 308);
  }
  if (slug.length > 1 || (slug.length === 1 && !featuredAgents.some(a => a.slug === slug[0]))) {
    return new Response('Page not found', { status: 404, headers: { 'X-Robots-Tag': 'noindex' } });
  }
  const [catalog, account] = await Promise.all([loadMinacoProductCatalog(), loadMarketingAccount()]);
  const html = slug.length ? renderAgentPage(slug[0], catalog, account) : renderAgentDirectory(catalog, account);
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-store' } });
}
