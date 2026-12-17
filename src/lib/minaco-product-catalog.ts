import { BILLING_PLANS } from '@/lib/billing-plans';

export type PublicAgent = {
  id: string;
  name: string;
  vendor: string;
  description: string;
  status: 'available' | 'experimental';
};

export type PublicModelRate = {
  provider: string;
  model: string;
  label: string;
  engines: string[];
  version: string;
  input: number;
  cachedInput: number;
  output: number;
  cacheWrite?: number;
  cacheWrite1h?: number;
  longContext?: {
    threshold: number;
    input: number;
    cachedInput: number;
    output: number;
    cacheWrite?: number;
    cacheWrite1h?: number;
  };
  pricingNote?: string;
  unit: 'credits' | 'microUSD';
};

export type PublicRelease = {
  version: string;
  releasedAt: string;
  platform: string;
  url: string;
  bytes: number;
  sha256: string;
};

export type MinacoProductCatalog = {
  generatedAt: string;
  plans: typeof BILLING_PLANS;
  agents: PublicAgent[];
  models: PublicModelRate[];
  release: PublicRelease | null;
  releases?: PublicRelease[];
  sources: {
    plans: 'minaco-billing';
    agentsAndModels: 'minaco-desktop-api' | 'unavailable';
    release: 'minaco-desktop-manifest' | 'unavailable';
  };
};

export function publicProductCatalog(catalog: MinacoProductCatalog): MinacoProductCatalog {
  return {
    ...catalog,
    models: catalog.models.map((model) => ({ ...model, provider: 'minaco', version: 'current' })),
  };
}

type DesktopConfig = {
  releaseManifestUrl?: unknown;
  engines?: unknown;
};

const defaultDesktopApiUrl = 'https://desktop-api.minaco.ai';

export async function loadMinacoProductCatalog(
  fetcher: typeof fetch = fetch,
  desktopApiUrl = process.env.MINACO_DESKTOP_API_URL || defaultDesktopApiUrl,
  { includeReleases = true } = {},
): Promise<MinacoProductCatalog> {
  const base = trustedServiceUrl(desktopApiUrl);
  const [configResult, modelsResult] = await Promise.allSettled([
    fetchJson(fetcher, new URL('/v1/public/config', base)),
    fetchJson(fetcher, new URL('/v1/public/models', base)),
  ]);

  const config = configResult.status === 'fulfilled' && isRecord(configResult.value)
    ? configResult.value as DesktopConfig
    : null;
  const agents = config ? publicAgents(config.engines) : [];
  const models = modelsResult.status === 'fulfilled' ? publicModels(modelsResult.value) : [];

  let release: PublicRelease | null = null;
  let releases: PublicRelease[] = [];
  if (includeReleases && config && typeof config.releaseManifestUrl === 'string') {
    try {
      releases = publicReleases(await fetchJson(fetcher, trustedPublicUrl(config.releaseManifestUrl)));
      release = releases.find((item) => item.platform === 'darwin-arm64') || releases[0] || null;
    } catch {
      release = null;
    }
  }

  return {
    generatedAt: new Date().toISOString(),
    plans: BILLING_PLANS,
    agents,
    models,
    release,
    releases,
    sources: {
      plans: 'minaco-billing',
      agentsAndModels: agents.length || models.length ? 'minaco-desktop-api' : 'unavailable',
      release: release ? 'minaco-desktop-manifest' : 'unavailable',
    },
  };
}

// Agent and model pages need the directory and rates, but never link to a specific installer.
export function loadAgentAndModelCatalog(fetcher: typeof fetch = fetch) {
  return loadMinacoProductCatalog(fetcher, undefined, { includeReleases: false });
}

async function fetchJson(fetcher: typeof fetch, url: URL): Promise<unknown> {
  const response = await fetcher(url, {
    headers: { accept: 'application/json' },
    signal: AbortSignal.timeout(4_000),
  });
  if (!response.ok) throw new Error(`Catalog request failed with ${response.status}.`);
  return response.json();
}

function publicAgents(value: unknown): PublicAgent[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry): PublicAgent[] => {
    if (!isRecord(entry)) return [];
    const status = entry.status;
    if (status !== 'available' && status !== 'experimental') return [];
    if (![entry.id, entry.name, entry.vendor, entry.description].every((item) => typeof item === 'string')) return [];
    return [{
      id: entry.id as string,
      name: entry.id === 'antigravity' ? 'Google Antigravity' : entry.name as string,
      vendor: entry.vendor as string,
      description: entry.description as string,
      status,
    }];
  });
}

function publicModels(value: unknown): PublicModelRate[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry): PublicModelRate[] => {
    if (!isRecord(entry)) return [];
    const unit = entry.unit === 'microUSD' ? 'microUSD' : 'credits';
    if (
      ![entry.provider, entry.model, entry.version].every((item) => typeof item === 'string') ||
      ![entry.input, entry.cachedInput, entry.output].every((item) => typeof item === 'number' && Number.isFinite(item))
    ) return [];
    return [{
      provider: entry.provider as string,
      model: entry.model as string,
      label: typeof entry.label === 'string' ? entry.label : entry.model as string,
      engines: Array.isArray(entry.engines) ? entry.engines.filter((item): item is string => typeof item === 'string') : [],
      version: entry.version as string,
      input: entry.input as number,
      cachedInput: entry.cachedInput as number,
      output: entry.output as number,
      ...cachePrices(entry),
      ...(isRecord(entry.longContext) &&
        typeof entry.longContext.threshold === 'number' && entry.longContext.threshold > 0 &&
        [entry.longContext.input, entry.longContext.cachedInput, entry.longContext.output].every(
          (n) => typeof n === 'number' && Number.isFinite(n) && n >= 0,
        ) ? { longContext: {
          threshold: entry.longContext.threshold,
          input: entry.longContext.input as number,
          cachedInput: entry.longContext.cachedInput as number,
          output: entry.longContext.output as number,
          ...cachePrices(entry.longContext),
        } } : {}),
      ...(typeof entry.pricingNote === 'string' ? { pricingNote: entry.pricingNote } : {}),
      unit,
    }];
  });
}

function cachePrices(entry: Record<string, unknown>) {
  return {
    ...(typeof entry.cacheWrite === 'number' && Number.isFinite(entry.cacheWrite) && entry.cacheWrite >= 0 ? { cacheWrite: entry.cacheWrite } : {}),
    ...(typeof entry.cacheWrite1h === 'number' && Number.isFinite(entry.cacheWrite1h) && entry.cacheWrite1h >= 0 ? { cacheWrite1h: entry.cacheWrite1h } : {}),
  };
}

function publicReleases(value: unknown): PublicRelease[] {
  if (!isRecord(value) || typeof value.version !== 'string' || typeof value.releasedAt !== 'string' || !Array.isArray(value.assets)) return [];
  const manifestVersion = value.version;
  const releasedAt = value.releasedAt;
  return value.assets.flatMap((asset): PublicRelease[] => {
    if (!isRecord(asset) || !['darwin-arm64', 'darwin-x64', 'win32-x64'].includes(String(asset.platform))) return [];
    if (typeof asset.url !== 'string' || typeof asset.bytes !== 'number' || !Number.isFinite(asset.bytes) || asset.bytes <= 0) return [];
    if (typeof asset.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(asset.sha256)) return [];
    const url = trustedPublicUrl(asset.url);
    if (url.origin !== 'https://downloads.minaco.ai' || !url.pathname.startsWith('/releases/') || !url.pathname.toLowerCase().endsWith(asset.platform === 'win32-x64' ? '.exe' : '.dmg')) return [];
    return [{
      version: typeof asset.version === 'string' ? asset.version : manifestVersion,
      releasedAt,
      platform: asset.platform as string,
      url: url.href,
      bytes: asset.bytes,
      sha256: asset.sha256,
    }];
  });
}

function trustedServiceUrl(value: string): URL {
  const url = new URL(value);
  const local = url.protocol === 'http:' && ['127.0.0.1', 'localhost'].includes(url.hostname);
  if (url.protocol !== 'https:' && !local) throw new Error('Desktop catalog requires HTTPS.');
  return url;
}

function trustedPublicUrl(value: string): URL {
  const url = new URL(value);
  const local = url.protocol === 'http:' && ['127.0.0.1', 'localhost'].includes(url.hostname);
  if (url.protocol !== 'https:' && !local) throw new Error('Public catalog URL requires HTTPS.');
  if (url.username || url.password) throw new Error('Credentialed catalog URLs are not allowed.');
  return url;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}
