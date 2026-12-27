import type { Workspace } from '../../session/types';

export type MerchantIdentity = {
  accountId: string | null;
  workspace: Workspace;
  businessId: string | null;
};

export type MerchantApplication = {
  id: string;
  accountId: string;
  businessId: string;
  eventId: string;
  status: 'Requested' | 'Waitlisted' | 'Accepted' | 'Declined';
  nextStep: string;
};

const mockApplications: readonly MerchantApplication[] = [
  {
    id: 'application-friday-river-coffee',
    accountId: 'dual-role',
    businessId: 'business-river-coffee',
    eventId: 'weekend-market',
    status: 'Requested',
    nextStep: 'Wait for the organizer to review your application.',
  },
];

export function listMerchantApplications(identity: MerchantIdentity): MerchantApplication[] {
  if (identity.workspace !== 'merchant' || !identity.accountId || !identity.businessId) return [];
  return mockApplications.filter(
    (application) =>
      application.accountId === identity.accountId &&
      application.businessId === identity.businessId,
  );
}

export function findMerchantApplication(identity: MerchantIdentity, applicationId: string) {
  return listMerchantApplications(identity).find((application) => application.id === applicationId);
}

export function findApplicationForEvent(identity: MerchantIdentity, eventId: string) {
  return listMerchantApplications(identity).find((application) => application.eventId === eventId);
}

export type MerchantEventAction =
  | { type: 'view'; applicationId: string }
  | { type: 'closed' }
  | { type: 'sign-in' }
  | { type: 'setup' }
  | { type: 'preview'; waitlist: boolean };

export function getMerchantEventAction(
  identity: MerchantIdentity,
  eventId: string,
  intake: 'open' | 'waitlist' | 'closed',
): MerchantEventAction {
  const application = findApplicationForEvent(identity, eventId);
  if (application) return { type: 'view', applicationId: application.id };
  if (intake === 'closed') return { type: 'closed' };
  if (!identity.accountId || identity.workspace === 'guest') return { type: 'sign-in' };
  if (!identity.businessId || identity.workspace !== 'merchant') return { type: 'setup' };
  return { type: 'preview', waitlist: intake === 'waitlist' };
}
