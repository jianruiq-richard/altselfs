import type { MetadataRoute } from 'next';
import { blogPosts } from '@/lib/blog';
import { productBrand } from '@/lib/brand';
import { isLegacyMarketingPath } from '@/lib/legacy-marketing-pages';
import { claudeCodexGuideSlug, guides, marketingPaths } from '@/lib/marketing/content';

// Record significant editorial changes only. A new build or catalog fetch isn't a content update.
const editorialUpdates = new Map([
  ['/', '2026-12-17'],
  ['/agents', '2026-12-17'],
  ['/agents/claude-code', '2026-12-17'],
  ['/agents/codex', '2026-12-17'],
  ['/agents/cursor', '2026-12-17'],
  ['/guidance', '2026-12-17'],
  [`/guides/${claudeCodexGuideSlug}`, '2026-12-17'],
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const primaryPaths = ['/pricing', '/agents', '/models', '/qwen4-max', '/guidance', '/download'];
  return [
    ...['/', ...primaryPaths, '/contact', '/terms', '/privacy', ...marketingPaths.filter((path) => !primaryPaths.includes(path))].map((path) => ({
      url: `${productBrand.canonicalUrl}${path === '/' ? '' : path}`,
      lastModified: path.startsWith('/guides/')
        ? guides.find(guide => path === `/guides/${guide.slug}`)?.updatedAt ?? editorialUpdates.get(path)
        : editorialUpdates.get(path),
    })),
    ...blogPosts.filter((post) => !isLegacyMarketingPath(`/blog/${post.slug}`)).map((post) => ({
      url: `${productBrand.canonicalUrl}/blog/${post.slug}`,
      lastModified: post.publishedAt,
    })),
  ];
}
