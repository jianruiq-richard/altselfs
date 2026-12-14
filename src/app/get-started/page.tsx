import type { Metadata } from 'next';
import { connection } from 'next/server';
import { prepareDesktopAccount } from '@/lib/desktop-onboarding';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { MinacoAuthFrame } from '@/components/minaco-auth-frame';
import styles from '@/components/minaco-auth-frame.module.css';
export const metadata: Metadata = { title: 'Get started | Minaco Desktop', robots: { index: false, follow: false } };
export default async function GetStarted() {
  await connection();
  let user;
  try {
    user = await prepareDesktopAccount();
  } catch {
    console.error('[get-started] Account initialization failed');
    return <MinacoAuthFrame title="We couldn’t finish setting up your account" description="Please try again before downloading Minaco Desktop.">
      <a className={styles.primary} href="/get-started">Try again</a>
    </MinacoAuthFrame>;
  }
  if (!user) redirect('/sign-up?redirect_url=%2Fget-started');
  return <MinacoAuthFrame title="Your account is ready." description="Bring your next project into Minaco Desktop.">
    <a className={styles.primary} href="/download">Download Minaco Desktop ↓</a>
    <p className={styles.note}>For Windows x64, Apple silicon Mac, or Intel Mac.</p>
    <ol className={styles.steps}>
      <li><div><strong>Install Minaco Desktop</strong><p>Run the Windows installer, or open the Mac DMG and drag Minaco into Applications.</p></div></li>
      <li><div><strong>Connect your account</strong><p>Open Minaco and choose “Connect Minaco account”. Use the account you just created.</p></div></li>
      <li><div><strong>Start with something on your list</strong><p>Create a workspace, pick an agent, and give it your first task.</p></div></li>
    </ol>
    <a className={styles.secondary} href="minaco://auth/complete">Already installed? Open Minaco Desktop</a>
    <details className={styles.recovery}><summary>The app didn’t open</summary><p>Open Minaco from the Start menu or Applications. If it isn’t there, download and install it first.</p></details>
    <p className={styles.switch}><Link href="/account">Manage your account, plan, and credits</Link></p>
  </MinacoAuthFrame>;
}
