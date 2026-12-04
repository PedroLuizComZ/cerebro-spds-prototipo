import { CompanyId, PROFILE_SETTINGS } from '@/data/mock';

/** Os perfis que esta pessoa aprova (ou, para quem não aprova, todos os que ela vê). */
export function inboxProfiles(profiles: readonly CompanyId[], approverName?: string): CompanyId[] {
  return profiles.filter((id) => !approverName || PROFILE_SETTINGS[id].approvers.includes(approverName));
}
