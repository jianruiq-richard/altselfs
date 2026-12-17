import { loadMarketingAccount } from '@/lib/marketing/account';
import { claudeCodexGuideSlug } from '@/lib/marketing/content';
import { renderGuide } from '@/lib/marketing/render';

export const dynamic = 'force-dynamic';

const guidanceAnchors = new Map([
  ['', ''],
  ['agent-context-handoff', '#switch-agents'],
  ['one-subscription-multiple-agents', '#usage'],
]);

export async function GET(request: Request, context: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await context.params;
  if (slug.length === 1 && slug[0] === claudeCodexGuideSlug) {
    const html = renderGuide(claudeCodexGuideSlug, await loadMarketingAccount());
    if (html) {
      return new Response(html, {
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-store' },
      });
    }
  }

  const anchor = slug.length <= 1 ? guidanceAnchors.get(slug[0] ?? '') : undefined;
  if (anchor !== undefined) {
    return new Response(null, {
      status: 308,
      headers: { Location: `/guidance${new URL(request.url).search}${anchor}`, 'Cache-Control': 'public, max-age=3600' },
    });
  }
  return new Response('Page not found', { status: 404, headers: { 'X-Robots-Tag': 'noindex' } });
}
