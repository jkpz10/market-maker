import { selectCurrentBusiness, useSessionStore } from '@/features/session/stores/sessionStore';
import type { MerchantIdentity } from '../services/applications';

export function useMerchantIdentity() {
  const accountId = useSessionStore((state) => state.accountId);
  const workspace = useSessionStore((state) => state.workspace);
  const business = useSessionStore(selectCurrentBusiness);
  const identity: MerchantIdentity = { accountId, workspace, businessId: business?.id ?? null };
  return { identity, business };
}

export function getMerchantIdentity(): MerchantIdentity {
  const state = useSessionStore.getState();
  return {
    accountId: state.accountId,
    workspace: state.workspace,
    businessId: selectCurrentBusiness(state)?.id ?? null,
  };
}
