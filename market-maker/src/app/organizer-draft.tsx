import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as Location from 'expo-location';
import { SafeAreaView } from 'react-native-safe-area-context';
import { eventCategories } from '@/features/events/data/events';
import type { EventCategory, MarketEvent } from '@/features/events/types';
import {
  getOwnedOrganizerEvent,
  saveOrganizerDraft,
} from '@/features/organizer/data/organizer-events';
import {
  draftFormFromEvent,
  validateDraft,
  rentalBreakdown,
  type DraftForm,
} from '@/features/organizer/drafts/draft-form';
import { retryDraftStorage, useDrafts } from '@/features/organizer/drafts/useDrafts';
import {
  selectCurrentOrganizer,
  selectIsOrganizerWorkspace,
  useSessionStore,
} from '@/features/session/stores/sessionStore';
import type { MockOrganizer } from '@/features/session/types';
import { LocationForm } from '@/features/location/components/LocationForm';
import { DateTimeField } from '@/features/organizer/components/DateTimeField';

type TextField = Exclude<keyof DraftForm, 'categories'>;

function Field({
  label,
  value,
  onChange,
  error,
  placeholder,
  multiline = false,
  decimal = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  multiline?: boolean;
  decimal?: boolean;
}) {
  return (
    <View className="gap-1.5">
      <Text className="text-sm font-semibold text-black">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        multiline={multiline}
        keyboardType={decimal ? 'numbers-and-punctuation' : 'default'}
        autoCapitalize="none"
        className={`rounded-xl border bg-white px-3 py-3 text-base text-black ${error ? 'border-red-600' : 'border-line'} ${multiline ? 'min-h-24' : 'min-h-12'}`}
        textAlignVertical={multiline ? 'top' : 'center'}
      />
      {!!error && (
        <Text accessibilityLiveRegion="polite" className="text-sm text-red-700">
          {error}
        </Text>
      )}
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View className="gap-4 rounded-2xl border border-line bg-white p-4">
      <Text accessibilityRole="header" className="text-lg font-bold text-black">
        {title}
      </Text>
      {children}
    </View>
  );
}

function DraftEditor({
  organizer,
  source,
  duplicate,
}: {
  organizer: MockOrganizer;
  source?: MarketEvent;
  duplicate: boolean;
}) {
  const [form, setForm] = useState(() => draftFormFromEvent(source, duplicate));
  const [attempted, setAttempted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [locating, setLocating] = useState(false);
  const [locationMessage, setLocationMessage] = useState('');
  const editing = !!source && !duplicate;
  const allowMissingVenuePin = editing && !source?.venuePin;
  const validation = validateDraft(form, allowMissingVenuePin);
  const errors = attempted ? validation.errors : {};
  const breakdown = rentalBreakdown(form);
  const update = (field: TextField, value: string) =>
    setForm((current) => ({ ...current, [field]: value }));
  const field = (
    name: TextField,
    label: string,
    options?: { placeholder?: string; multiline?: boolean; decimal?: boolean },
  ) => (
    <Field
      label={label}
      value={form[name]}
      onChange={(value) => update(name, value)}
      error={errors[name]}
      {...options}
    />
  );
  const toggleCategory = (category: EventCategory) =>
    setForm((current) => ({
      ...current,
      categories: current.categories.includes(category)
        ? current.categories.filter((entry) => entry !== category)
        : [...current.categories, category],
    }));
  const locate = async () => {
    setLocating(true);
    setLocationMessage('');
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!permission.granted) {
        setLocationMessage(
          'Location permission was declined. Enter the venue coordinates manually.',
        );
        return;
      }
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      setForm((current) => ({
        ...current,
        latitude: position.coords.latitude.toFixed(6),
        longitude: position.coords.longitude.toFixed(6),
      }));
    } catch {
      setLocationMessage('Current location is unavailable. Enter the venue coordinates manually.');
    } finally {
      setLocating(false);
    }
  };
  const save = async () => {
    setAttempted(true);
    setSaveError('');
    if (!validation.fields || saving) return;
    const state = useSessionStore.getState();
    if (!selectIsOrganizerWorkspace(state) || selectCurrentOrganizer(state)?.id !== organizer.id) {
      setSaveError('Organizer access has changed.');
      return;
    }
    setSaving(true);
    try {
      const event = await saveOrganizerDraft(organizer, form, source?.id, duplicate);
      const latest = useSessionStore.getState();
      if (
        selectIsOrganizerWorkspace(latest) &&
        selectCurrentOrganizer(latest)?.id === organizer.id
      ) {
        latest.selectOrganizerEvent(event.id);
        if (router.canGoBack()) router.back();
        else router.replace('/organizer/events');
      }
    } catch {
      setSaveError('Unable to save your event. Your edits are still here. Please try again.');
    } finally {
      setSaving(false);
    }
  };
  const pinValid =
    form.latitude.trim() &&
    form.longitude.trim() &&
    Math.abs(Number(form.latitude)) <= 90 &&
    Math.abs(Number(form.longitude)) <= 180;
  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} className="flex-1 bg-canvas">
      <Stack.Screen
        options={{ title: duplicate ? 'Duplicate event' : editing ? 'Edit event' : 'New draft' }}
      />
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentInsetAdjustmentBehavior="automatic"
          contentContainerClassName="gap-4 px-5 pb-6 pt-4"
        >
          {duplicate && (
            <Text className="text-sm text-secondary">
              Set the new event schedule and application deadline. Your copy starts with independent
              applications, bookings, and updates.
            </Text>
          )}
          <Section title="Market details">
            {field('title', 'Event name')}
            {field('description', 'Description', { multiline: true })}
            {field('coverImageUrl', 'Cover image URL', { placeholder: 'https://…' })}
            {/^https?:\/\//.test(form.coverImageUrl) && (
              <Image
                source={{ uri: form.coverImageUrl }}
                accessibilityLabel="Event cover preview"
                resizeMode="cover"
                className="h-36 rounded-xl bg-canvas"
              />
            )}
          </Section>
          <Section title="Venue">
            {field('place', 'Venue name')}
            {field('venueAddress', 'Street address', {
              placeholder: 'Street, building or landmark',
            })}
            <LocationForm
              initialCityId={form.locationId}
              onChange={(selection) =>
                setForm((current) => ({
                  ...current,
                  city: selection?.city ?? '',
                  locationId: selection?.cityId ?? '',
                  timeZone: selection?.timeZone ?? current.timeZone,
                }))
              }
            />
            {!!errors.city && <Text className="text-sm text-red-700">Choose a city.</Text>}
            <Text className="text-sm text-secondary">Venue time zone: {form.timeZone}</Text>
            <Text className="text-sm text-secondary">Map pin coordinates</Text>
            <View className="flex-row gap-3">
              <View className="flex-1">{field('latitude', 'Latitude', { decimal: true })}</View>
              <View className="flex-1">{field('longitude', 'Longitude', { decimal: true })}</View>
            </View>
            <Pressable
              accessibilityRole="button"
              disabled={locating}
              onPress={locate}
              className="min-h-11 justify-center"
            >
              <Text className="font-semibold text-black">
                {locating ? 'Finding location…' : 'Use current location for pin'}
              </Text>
            </Pressable>
            {!!locationMessage && <Text className="text-sm text-secondary">{locationMessage}</Text>}
            {!!pinValid && (
              <Pressable
                accessibilityRole="link"
                onPress={() =>
                  void Linking.openURL(
                    'https://www.google.com/maps/search/?api=1&query=' +
                      encodeURIComponent(form.latitude + ',' + form.longitude),
                  ).catch(() => setLocationMessage('Unable to open the map.'))
                }
                className="min-h-11 justify-center"
              >
                <Text className="font-semibold text-black">Preview pin on map ↗</Text>
              </Pressable>
            )}
          </Section>
          <Section title="Schedule">
            <Text className="text-sm text-secondary">
              Dates and times are local to {form.timeZone || 'the venue'} using a 24-hour clock.
            </Text>
            {(
              [
                ['startDate', 'Start date', 'date'],
                ['startTime', 'Start time', 'time'],
                ['endDate', 'End date', 'date'],
                ['endTime', 'End time', 'time'],
                ['deadlineDate', 'Application deadline date', 'date'],
                ['deadlineTime', 'Application deadline time', 'time'],
              ] as const
            ).map(([name, label, mode]) => (
              <DateTimeField
                key={name}
                label={label}
                mode={mode}
                value={form[name]}
                onChange={(value) => update(name, value)}
                timeZone={form.timeZone}
                error={errors[name]}
              />
            ))}
          </Section>
          <Section title="Booths and applications">
            <Text className="text-sm font-semibold text-black">Accepted categories</Text>
            <View className="flex-row flex-wrap gap-2">
              {eventCategories
                .filter((category): category is EventCategory => category !== 'All')
                .map((category) => {
                  const selected = form.categories.includes(category);
                  return (
                    <Pressable
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked: selected }}
                      key={category}
                      onPress={() => toggleCategory(category)}
                      className={`min-h-11 justify-center rounded-full border border-black px-4 ${selected ? 'bg-black' : 'bg-white'}`}
                    >
                      <Text
                        className={
                          selected ? 'font-semibold text-white' : 'font-semibold text-black'
                        }
                      >
                        {category}
                      </Text>
                    </Pressable>
                  );
                })}
            </View>
            {!!errors.categories && (
              <Text className="text-sm text-red-700">{errors.categories}</Text>
            )}
            {field('capacity', 'Booth capacity', { decimal: true })}
            {field('rentalFee', 'Total rental fee for the event (PHP)', {
              decimal: true,
              placeholder: '3000',
            })}
            {breakdown && (
              <Text className="text-sm text-secondary">
                ₱{breakdown.dailyFee.toLocaleString('en-PH', { maximumFractionDigits: 2 })}/day ·{' '}
                {breakdown.days} {breakdown.days === 1 ? 'day' : 'days'}
              </Text>
            )}
            {field('downpayment', 'Required downpayment (PHP)', { decimal: true })}
            {field('interestTarget', 'Merchant interest target (optional)', { decimal: true })}
          </Section>
          <Section title="Event guidelines">
            {field('rules', 'Rules (one per line)', { multiline: true })}
            {field('setupInstructions', 'Setup instructions', { multiline: true })}
          </Section>
          {!!saveError && (
            <Text accessibilityLiveRegion="polite" className="text-red-700">
              {saveError}
            </Text>
          )}
          {attempted && Object.keys(errors).length > 0 && (
            <Text accessibilityLiveRegion="polite" className="text-red-700">
              Correct the highlighted fields to save your event.
            </Text>
          )}
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: saving }}
            disabled={saving}
            onPress={save}
            className="min-h-12 items-center justify-center rounded-xl bg-black"
          >
            {saving ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="font-bold text-white">
                {editing ? 'Save changes' : 'Save draft'}
              </Text>
            )}
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export default function OrganizerDraftRoute() {
  const snapshots = useDrafts();
  const organizer = useSessionStore(selectCurrentOrganizer);
  const eligible = useSessionStore(selectIsOrganizerWorkspace);
  const { sourceId, mode } = useLocalSearchParams<{ sourceId?: string; mode?: string }>();
  if (!eligible || !organizer) return null;
  if (snapshots.status === 'loading')
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator accessibilityLabel="Loading events" />
      </View>
    );
  if (snapshots.status === 'error')
    return (
      <View className="flex-1 items-center justify-center gap-3 p-5">
        <Text>Unable to load saved events.</Text>
        <Pressable accessibilityRole="button" onPress={retryDraftStorage}>
          <Text className="font-bold">Try again</Text>
        </Pressable>
      </View>
    );
  const duplicate = mode === 'duplicate';
  const source =
    typeof sourceId === 'string' ? getOwnedOrganizerEvent(organizer.id, sourceId) : undefined;
  if ((sourceId !== undefined && !source) || (duplicate && !source))
    return (
      <View className="flex-1 items-center justify-center p-5">
        <Text>This event is unavailable.</Text>
      </View>
    );
  return (
    <DraftEditor
      key={organizer.id + (source?.id ?? 'new') + mode}
      organizer={organizer}
      source={source}
      duplicate={duplicate}
    />
  );
}
