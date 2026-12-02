import { resolveMacDownloadPlatform } from './mac-download-platform';

export function desktopOS(headers: Pick<Headers, 'get'>): 'Windows' | 'Mac' | 'other' {
  const hint = headers.get('sec-ch-ua-platform')?.replaceAll('"', '').toLowerCase();
  const ua = headers.get('user-agent') || '';
  if (/iPad|iPhone|Android|Windows Phone/i.test(ua)) return 'other';
  if (hint) return hint === 'windows' ? 'Windows' : hint === 'macos' ? 'Mac' : 'other';
  return /Windows NT/i.test(ua) ? 'Windows' : /Macintosh|Mac OS X/i.test(ua) ? 'Mac' : 'other';
}
export function downloadPlatform(params: URLSearchParams, headers: Pick<Headers, 'get'>) {
  const explicit = params.get('platform');
  if (explicit) return ['win32-x64','darwin-arm64','darwin-x64'].includes(explicit) ? explicit : null;
  const legacy = params.get('arch');
  if (legacy && /^(intel|x64|darwin-x64|arm64|apple-silicon|darwin-arm64)$/i.test(legacy)) return resolveMacDownloadPlatform(legacy, null);
  const os = desktopOS(headers);
  if (os === 'Windows') return 'win32-x64';
  if (os === 'Mac') return resolveMacDownloadPlatform(null, headers.get('sec-ch-ua-arch'));
  return null;
}
