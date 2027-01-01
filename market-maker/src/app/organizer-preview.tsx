import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { PublicationMode } from '@/features/events/types';
import { formatEventDateRange } from '@/features/events/utils/dateRange';
import { getOwnedOrganizerEvent, getPublicationHold, publishOrganizerEvent } from '@/features/organizer/data/organizer-events';
import { useDrafts } from '@/features/organizer/drafts/useDrafts';
import { selectCurrentOrganizer, selectIsOrganizerWorkspace, useSessionStore } from '@/features/session/stores/sessionStore';

export default function OrganizerPreview() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { status } = useDrafts();
  const organizer = useSessionStore(selectCurrentOrganizer);
  const eligible = useSessionStore(selectIsOrganizerWorkspace);
  const reviewRequested = useSessionStore((state) => state.reviewRequested);
  const requestReview = useSessionStore((state) => state.requestOrganizerReview);
  const [mode, setMode] = useState<PublicationMode>('applications');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const publishing = useRef(false);
  const event = organizer && typeof id === 'string' ? getOwnedOrganizerEvent(organizer.id, id) : undefined;
  if (!eligible || !organizer) return null;
  if (!event) return <View className="flex-1 items-center justify-center bg-canvas"><Text>{status === 'loading' ? 'Loading event…' : 'Event unavailable'}</Text></View>;
  const hold = getPublicationHold(event);
  const verified = organizer.verification === 'verified';

  async function publish() {
    if (!organizer || !event || publishing.current) return;
    publishing.current = true;
    setSaving(true);
    setError('');
    try {
      await publishOrganizerEvent(organizer, event.id, mode);
      router.back();
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'Unable to publish. Please retry.');
    } finally {
      publishing.current = false;
      setSaving(false);
    }
  }

  return (
    <SafeAreaView edges={['bottom']} className="flex-1 bg-canvas">
      <ScrollView contentContainerClassName="gap-4 px-[22px] py-5">
        <View className="gap-2 rounded-2xl p-5" style={{ backgroundColor: event.accent }}>
          <Text className="text-sm font-semibold text-secondary">{event.organizer} · Preview</Text>
          <Text className="text-3xl font-bold text-black">{event.title}</Text>
          <Text className="text-sm text-black">{formatEventDateRange(event)} · {event.city}</Text>
          <Text className="text-sm text-black">{event.place}{event.venueAddress ? ', ' + event.venueAddress : ''}</Text>
          <Text className="text-sm text-black">{event.description}</Text>
          <Text className="font-bold text-black">{event.fee} · {event.capacity} stalls</Text>
          <Text className="text-sm text-black">{event.categories.join(' · ')}</Text>
        </View>
        <View className="gap-2 rounded-2xl border border-line bg-white p-4">
          <Text className="text-lg font-bold text-black">Organizer verification</Text>
          <Text className="text-sm text-secondary">{verified ? 'Verified · eligible to publish' : reviewRequested ? 'Review requested · awaiting verification' : 'Verification pending · request profile review to publish'}</Text>
          {!verified && !reviewRequested && <Pressable accessibilityRole="button" onPress={requestReview} className="min-h-11 justify-center"><Text className="font-semibold text-black">Request profile review</Text></Pressable>}
        </View>
        <View className="gap-3 rounded-2xl border border-line bg-white p-4">
          <Text className="text-lg font-bold text-black">Publication mode</Text>
          {(['applications', 'interest'] as const).map((option) => (
            <Pressable key={option} accessibilityRole="radio" accessibilityState={{ checked: mode === option }} disabled={saving} onPress={() => setMode(option)} className={`gap-1 rounded-xl border p-3 ${mode === option ? 'border-black bg-canvas' : 'border-line'}`}>
              <Text className="font-semibold text-black">{option === 'applications' ? 'Direct applications' : 'Gathering interest'} {mode === option ? '✓' : ''}</Text>
              <Text className="text-sm text-secondary">{option === 'applications' ? 'Publish the event for merchant applications.' : 'Mark the dates and area as tentative while planning the event.'}</Text>
            </Pressable>
          ))}
          {mode === 'interest' && <Text className="text-sm text-secondary">Tentative: {formatEventDateRange(event)} · {event.city}{event.interestTarget ? ` · Target: ${event.interestTarget} merchants` : ''}</Text>}
        </View>
        <View className="gap-2 rounded-2xl border border-line bg-white p-4">
          <Text className="text-lg font-bold text-black">Market rules</Text>
          {event.rules.map((rule, index) => <Text key={index} className="text-sm text-secondary">{rule}</Text>)}
        </View>
        {hold && <Text accessibilityRole="alert" className="text-sm text-red-700">{hold}</Text>}
        {error && <Text accessibilityRole="alert" className="text-sm text-red-700">{error}</Text>}
        <Pressable accessibilityRole="button" disabled={saving || !verified || Boolean(hold) || status !== 'ready' || event.status !== 'draft'} onPress={() => void publish()} className={`min-h-12 items-center justify-center rounded-xl ${saving || !verified || hold || status !== 'ready' || event.status !== 'draft' ? 'bg-gray-300' : 'bg-black'}`}>
          <Text className="font-bold text-white">{saving ? 'Publishing…' : event.status === 'published' ? 'Published' : 'Publish event'}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" disabled={saving} onPress={() => router.replace({ pathname: '/organizer-draft', params: { sourceId: event.id } })} className="min-h-11 items-center justify-center"><Text className="font-semibold text-black">Edit event</Text></Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
