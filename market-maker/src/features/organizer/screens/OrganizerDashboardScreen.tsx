import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import { DashboardLoadState } from '../components/DashboardLoadState';
import {
  getDashboardMetrics,
  getDashboardRoster,
  type DashboardFilter,
  type OrganizerDashboardSnapshot,
} from '../data/organizer-dashboard';
import { useOrganizerDashboard } from '../hooks/useOrganizerDashboard';

const tasks: { filter: DashboardFilter; label: string }[] = [
  { filter: 'pending', label: 'Pending applications' },
  { filter: 'permits', label: 'Missing permits' },
  { filter: 'balances', label: 'Outstanding balances' },
  { filter: 'stalls', label: 'Pending stall assignment' },
  { filter: 'updates', label: 'Unread updates' },
];

function DashboardContent({ snapshot }: { snapshot: OrganizerDashboardSnapshot }) {
  const [expanded, setExpanded] = useState<DashboardFilter | null>(null);
  const metrics = getDashboardMetrics(snapshot);
  const cards = [
    { label: 'Interested businesses', value: metrics.interested },
    { label: 'Applicants', value: metrics.applicants },
    { label: 'Accepted merchants', value: metrics.accepted },
    { label: 'Remaining slots', value: metrics.remaining },
  ];

  return (
    <View className="gap-5">
      <View className="gap-3">
        <Text accessibilityRole="header" className="text-lg font-bold text-black">
          Event overview
        </Text>
        <View className="flex-row flex-wrap gap-3">
          {cards.map((card) => (
            <View
              key={card.label}
              accessible
              accessibilityLabel={`${card.label}, ${card.value}`}
              className="min-w-[42%] flex-1 gap-1 rounded-2xl border border-line bg-white p-4"
            >
              <Text className="text-[30px] font-bold text-black">{card.value}</Text>
              <Text className="text-sm text-secondary">{card.label}</Text>
            </View>
          ))}
        </View>
        <Text className="text-sm text-secondary">
          {snapshot.capacity} total merchant spaces. Secured booths and active invitations use
          capacity.
        </Text>
      </View>
      <View className="gap-3">
        <Text accessibilityRole="header" className="text-lg font-bold text-black">
          Needs attention
        </Text>
        <View className="overflow-hidden rounded-2xl border border-line bg-white">
          {tasks.map(({ filter, label }, index) => {
            const rows = getDashboardRoster(snapshot, filter);
            const isExpanded = expanded === filter;
            return (
              <View key={filter} className={index > 0 ? 'border-t border-line' : undefined}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`${label}, ${rows.length}`}
                  accessibilityState={{ expanded: isExpanded }}
                  onPress={() => setExpanded(isExpanded ? null : filter)}
                  className="min-h-14 flex-row items-center gap-3 px-4 py-3"
                >
                  <Text className="flex-1 text-base font-semibold text-black">{label}</Text>
                  <Text className="text-lg font-bold text-black">{rows.length}</Text>
                  <AppIcon icon={isExpanded ? ChevronDown : ChevronRight} />
                </Pressable>
                {isExpanded && (
                  <View className="gap-3 border-t border-line px-4 py-3">
                    {rows.length === 0 ? (
                      <Text className="text-sm text-secondary">
                        Nothing to review for this event.
                      </Text>
                    ) : (
                      rows.map((row) => (
                        <View key={row.id} className="gap-1">
                          <Text className="font-semibold text-black">{row.name}</Text>
                          {row.detail && (
                            <Text className="text-sm text-secondary">{row.detail}</Text>
                          )}
                        </View>
                      ))
                    )}
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

export function OrganizerDashboardScreen({
  organizerId,
  eventId,
}: {
  organizerId: string;
  eventId: string;
}) {
  const { state, retry } = useOrganizerDashboard(organizerId, eventId);
  if (state.status !== 'success') return <DashboardLoadState state={state} retry={retry} />;
  return (
    <DashboardContent key={JSON.stringify([organizerId, eventId])} snapshot={state.snapshot} />
  );
}
