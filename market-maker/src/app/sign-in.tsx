import { startMerchantApplication } from '@/features/merchant/services/applicationNavigation';
import { MockSignInScreen } from '@/features/session/screens/MockSignInScreen';

export default function SignInModal() {
  return (
    <MockSignInScreen
      modal
      onSignedIn={(action) =>
        action?.type === 'apply' && startMerchantApplication(action.eventId, true)
      }
    />
  );
}
