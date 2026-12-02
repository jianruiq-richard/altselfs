import { headers } from 'next/headers';
import { desktopOS } from '@/lib/desktop-download';
import type { Metadata, Viewport } from 'next';
import { MinacoDownloadPage } from '@/components/minaco-download-page';
import { loadMinacoProductCatalog } from '@/lib/minaco-product-catalog';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Download Minaco for Windows and macOS | Try for free',
  description: 'Try Minaco for free. Download Minaco Desktop for Windows x64 or Mac, then connect your Minaco account in the app.',
  alternates: { canonical: '/download' },
};

export const viewport: Viewport = { themeColor: '#090909' };

export default async function DownloadPage({
  searchParams,
}: {
  searchParams: Promise<{ workspace?: string }>;
}) {
  const [catalog, params] = await Promise.all([loadMinacoProductCatalog(), searchParams]);
  return <MinacoDownloadPage os={desktopOS(await headers())} release={catalog.release} releases={catalog.releases || (catalog.release ? [catalog.release] : [])} workspace={params.workspace?.trim() || null} />;
}
