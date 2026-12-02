import type { PublicRelease } from '@/lib/minaco-product-catalog';
import { MacDownloadOptions } from './mac-download-options';
import { MinacoAuthFrame } from './minaco-auth-frame';
import styles from './minaco-auth-frame.module.css';

export function MinacoDownloadPage({ release, releases, workspace, os }: { release: PublicRelease | null; releases: PublicRelease[]; workspace: string | null; os: 'Windows' | 'Mac' | 'other' }) {
  return <MinacoAuthFrame title="Install Minaco Desktop." description="Your agents, tools, and connected apps. Together on your computer.">
    {release ? <>
      <MacDownloadOptions releases={releases} os={os} />
      <p className={styles.note}><strong>Try for free.</strong><br />Windows x64 · macOS 13 or later (Apple silicon or Intel)<br />Published by Astromar Limited<br />Mac installers are signed and notarized. The Windows installer is currently unsigned; Windows may show an unknown publisher notice.</p>
    </> : <p className={styles.note} role="status">The download is temporarily unavailable. Please refresh this page in a moment.</p>}
    {workspace ? <p className={styles.note}>Your next workspace: “{workspace}”</p> : null}
    <ol className={styles.steps}>
      <li><div><strong>Install Minaco</strong><p>On Windows, run the downloaded .exe and follow the setup wizard. On Mac, open the DMG and drag Minaco into Applications.</p></div></li>
      <li><div><strong>Connect your account</strong><p>Open Minaco and choose “Connect Minaco account”. Sign in or create your account in the browser, then confirm the connection.</p></div></li>
      <li><div><strong>Start your first project</strong><p>Return to Minaco Desktop. Create a workspace, choose an agent, and send your first message.</p></div></li>
    </ol>
    <a className={styles.secondary} href="minaco://auth/complete" data-analytics-cta="open_installed_minaco" data-analytics-location="download_page">Already installed? Open Minaco Desktop</a>
    <details className={styles.recovery}><summary>The app didn’t open</summary><p>Open Minaco from the Windows Start menu or the Mac Applications folder.</p></details>
  </MinacoAuthFrame>;
}
