import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { Pressable, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDrafts } from '@/features/organizer/drafts/useDrafts';
import { getCurrentEventsData } from '@/features/events/data/events';
import { useEventIntakeStatus } from '@/features/events/hooks/useEventIntakeStatus';
import { useSessionStore, type BusinessCategory } from '@/features/session/stores/sessionStore';
import { useMerchantIdentity, getMerchantIdentity } from '../hooks/useMerchantIdentity';
import {
  findApplicationForEvent,
  findMerchantApplication,
  listMerchantApplications,
} from '../services/applications';
import { BusinessSetupScreen } from './BusinessSetupScreen';
import { MerchantApplicationScreen } from './MerchantApplicationScreen';
import { MyEventsScreen } from './MyEventsScreen';

function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/');
}

function UnavailableApplication() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-canvas px-[22px]">
      <Text className="text-lg font-bold text-black">Application unavailable</Text>
      <Text className="mt-2 text-center text-sm text-secondary">
        This opportunity may be closed or outside your current workspace.
      </Text>
      <Pressable
        onPress={() => router.replace('/')}
        accessibilityRole="button"
        className="mt-5 min-h-11 items-center justify-center rounded-xl bg-black px-5"
      >
        <Text className="text-sm font-bold text-white">Back to Discover</Text>
      </Pressable>
    </SafeAreaView>
  );
}

export function BusinessSetupRoute() {
  const { eventId } = useLocalSearchParams<{ eventId?: string }>();
  const { identity, business } = useMerchantIdentity();
  const completeSetup = useSessionStore((state) => state.completeMerchantSetup);
  if (!identity.accountId) return <Redirect href="/" />;

  function complete(name: string, category: BusinessCategory) {
    completeSetup(name, category);
    if (eventId) {
      const application = findApplicationForEvent(getMerchantIdentity(), eventId);
      if (application)
        router.replace({ pathname: '/applications/[id]', params: { id: application.id } });
      else router.replace({ pathname: '/application-preview/[id]', params: { id: eventId } });
    } else {
      goBack();
    }
  }

  return <BusinessSetupScreen business={business} onComplete={complete} onCancel={goBack} />;
}

export function MyEventsRoute() {
  useDrafts();
  const { identity, business } = useMerchantIdentity();
  if (identity.workspace !== 'merchant' || !business) return <Redirect href="/" />;
  const events = getCurrentEventsData();
  const applications = listMerchantApplications(identity).map((application) => ({
    application,
    event: events.find((event) => event.id === application.eventId),
  }));
  return (
    <MyEventsScreen
      businessName={business.name}
      applications={applications}
      onDiscover={() => router.navigate('/')}
      onOpenApplication={(id) => router.push({ pathname: '/applications/[id]', params: { id } })}
    />
  );
}

export function ApplicationStatusRoute() {
  useDrafts();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { identity, business } = useMerchantIdentity();
  const application = id ? findMerchantApplication(identity, id) : undefined;
  const event = application
    ? getCurrentEventsData().find((item) => item.id === application.eventId)
    : undefined;
  const intake = useEventIntakeStatus(event);
  if (identity.workspace !== 'merchant' || !business) return <Redirect href="/" />;
  if (!event || !application) return <UnavailableApplication />;
  return (
    <MerchantApplicationScreen
      event={event}
      business={business}
      application={application}
      intake={intake}
      onBack={goBack}
    />
  );
}

export function ApplicationPreviewRoute() {
  useDrafts();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { identity, business } = useMerchantIdentity();
  const event = getCurrentEventsData().find(
    (item) => item.id === id && (item.status === 'published' || item.status === 'closed'),
  );
  const intake = useEventIntakeStatus(event);
  if (identity.workspace !== 'merchant' || !business) return <Redirect href="/" />;
  if (!event) return <UnavailableApplication />;
  const application = findApplicationForEvent(identity, event.id);
  if (application)
    return <Redirect href={{ pathname: '/applications/[id]', params: { id: application.id } }} />;
  return (
    <MerchantApplicationScreen event={event} business={business} intake={intake} onBack={goBack} />
  );
}
