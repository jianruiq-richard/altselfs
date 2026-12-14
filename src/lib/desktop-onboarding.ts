import { getInvestorOrNull } from '@/lib/investor-auth';
import { personalAgentInternalFetch } from '@/lib/personal-agent-internal';

// Both entry points must initialize the same account before Desktop can read its balance.
export async function prepareDesktopAccount(
  resolveUser: () => Promise<{ id: string } | null> = getInvestorOrNull,
  initialize: (path: string) => Promise<unknown> = personalAgentInternalFetch,
) {
  const user = await resolveUser();
  if (!user) return null;
  await initialize(`/internal/billing/capacity?${new URLSearchParams({ investorId: user.id })}`);
  return user;
}
