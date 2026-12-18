import { useMemo, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type Category = 'Food' | 'Drinks' | 'Non-food';
type MarketEvent = {
  id: string;
  title: string;
  organizer: string;
  date: string;
  day: string;
  place: string;
  fee: string;
  categories: Category[];
  accent: string;
  tag: string;
};

const events: MarketEvent[] = [
  {
    id: 'weekend-market',
    title: 'The Weekend Market',
    organizer: 'Habi Collective',
    date: 'JAN 09 - 10',
    day: 'SAT - SUN',
    place: 'Centrio Ayala Mall',
    fee: '₱1,500',
    categories: ['Food', 'Drinks', 'Non-food'],
    accent: '#D7F3D8',
    tag: 'Applications open',
  },
  {
    id: 'sunday-social',
    title: 'Sunday Social Club',
    organizer: 'Good Day CDO',
    date: 'JAN 16',
    day: 'SATURDAY',
    place: 'The Loop, Limketkai',
    fee: '₱1,200',
    categories: ['Drinks', 'Non-food'],
    accent: '#FFE3C6',
    tag: 'Few spots left',
  },
  {
    id: 'night-market',
    title: 'Night Market Sessions',
    organizer: 'Local Loop Events',
    date: 'JAN 23 - 24',
    day: 'FRI - SAT',
    place: 'Gast Park, Uptown',
    fee: '₱1,000',
    categories: ['Food', 'Drinks'],
    accent: '#DCE5FF',
    tag: 'Applications open',
  },
];

const categories: Array<'All' | Category> = ['All', 'Food', 'Drinks', 'Non-food'];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | Category>('All');
  const [search, setSearch] = useState('');
  const [saved, setSaved] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState('Discover');

  const visibleEvents = useMemo(() => {
    const term = search.trim().toLowerCase();
    return events.filter((event) => {
      const categoryMatch = selectedCategory === 'All' || event.categories.includes(selectedCategory);
      const searchMatch = !term || `${event.title} ${event.organizer} ${event.place}`.toLowerCase().includes(term);
      return categoryMatch && searchMatch;
    });
  }, [search, selectedCategory]);

  const toggleSaved = (id: string) => {
    setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.page}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <View>
              <Text style={styles.eyebrow}>THURSDAY, JUNE 18</Text>
              <Text style={styles.greeting}>Find your next{`\n`}pop-up.</Text>
            </View>
            <Pressable style={styles.avatar} accessibilityLabel="Open your profile">
              <Text style={styles.avatarText}>JZ</Text>
            </Pressable>
          </View>

          <View style={styles.locationRow}>
            <Text style={styles.pin}>⌖</Text>
            <Text style={styles.locationText}>Cagayan de Oro</Text>
            <Text style={styles.locationChange}>Change</Text>
          </View>

          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>⌕</Text>
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search events or locations"
              placeholderTextColor={COLORS.muted}
              style={styles.searchInput}
              returnKeyType="search"
              accessibilityLabel="Search events or locations"
            />
            <Pressable style={styles.filterButton} accessibilityLabel="Filter events">
              <Text style={styles.filterIcon}>☷</Text>
            </Pressable>
          </View>

          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionTitle}>Explore markets</Text>
              <Text style={styles.sectionSub}>Find a spot for your next setup</Text>
            </View>
            <Pressable accessibilityRole="button">
              <Text style={styles.seeAll}>See all</Text>
            </Pressable>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryList}>
            {categories.map((category) => {
              const selected = category === selectedCategory;
              return (
                <Pressable
                  key={category}
                  onPress={() => setSelectedCategory(category)}
                  style={[styles.categoryChip, selected && styles.categoryChipSelected]}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                >
                  <Text style={[styles.categoryText, selected && styles.categoryTextSelected]}>{category}</Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <Text style={styles.sectionTitle}>Featured this week</Text>
          <Pressable style={styles.featuredCard} accessibilityRole="button">
            <View style={styles.featuredArt}>
              <View style={styles.sunShape} />
              <View style={styles.archShape} />
              <View style={styles.featuredArtTextWrap}>
                <Text style={styles.featuredKicker}>HABI COLLECTIVE PRESENTS</Text>
                <Text style={styles.featuredArtTitle}>A weekend{`\n`}made local.</Text>
                <Text style={styles.featuredArtDate}>JANUARY 09 — 10  ·  CENTRIO</Text>
              </View>
              <View style={styles.featuredStamp}>
                <Text style={styles.featuredStampText}>POP{`\n`}UP</Text>
              </View>
            </View>
            <View style={styles.featuredInfo}>
              <View style={styles.featuredInfoTop}>
                <View style={styles.flexOne}>
                  <Text style={styles.eventTitle}>The Weekend Market</Text>
                  <Text style={styles.eventMeta}>Centrio Ayala Mall  ·  Jan 09–10</Text>
                </View>
                <Pressable onPress={() => toggleSaved('weekend-market')} style={styles.saveButton} accessibilityLabel={saved.includes('weekend-market') ? 'Remove saved event' : 'Save event'}>
                  <Text style={styles.saveIcon}>{saved.includes('weekend-market') ? '♥' : '♡'}</Text>
                </Pressable>
              </View>
              <View style={styles.featuredBottom}>
                <Text style={styles.openBadge}>●  Applications open</Text>
                <Text style={styles.feeText}>from ₱1,500</Text>
              </View>
            </View>
          </Pressable>

          <View style={[styles.sectionHeading, styles.upcomingHeading]}>
            <View>
              <Text style={styles.sectionTitle}>Coming up</Text>
              <Text style={styles.sectionSub}>{visibleEvents.length} markets to explore</Text>
            </View>
            <Pressable accessibilityRole="button">
              <Text style={styles.seeAll}>View calendar</Text>
            </Pressable>
          </View>

          {visibleEvents.length > 0 ? visibleEvents.map((event) => (
            <EventRow key={event.id} event={event} saved={saved.includes(event.id)} onToggleSaved={() => toggleSaved(event.id)} />
          )) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No markets found</Text>
              <Text style={styles.emptyText}>Try another category or search term.</Text>
            </View>
          )}
          <View style={styles.footerSpace} />
        </ScrollView>

        <View style={styles.tabBar}>
          <TabItem label="Discover" icon="⌂" active={activeTab === 'Discover'} onPress={() => setActiveTab('Discover')} />
          <TabItem label="Saved" icon="♡" active={activeTab === 'Saved'} onPress={() => setActiveTab('Saved')} />
          <TabItem label="My events" icon="▤" active={activeTab === 'My events'} onPress={() => setActiveTab('My events')} />
          <TabItem label="Profile" icon="◯" active={activeTab === 'Profile'} onPress={() => setActiveTab('Profile')} />
        </View>
      </View>
    </SafeAreaView>
  );
}

function EventRow({ event, saved, onToggleSaved }: { event: MarketEvent; saved: boolean; onToggleSaved: () => void }) {
  return (
    <View style={styles.eventRow}>
      <View style={[styles.eventThumbnail, { backgroundColor: event.accent }]}>
        <Text style={styles.thumbnailTop}>{event.day}</Text>
        <Text style={styles.thumbnailDate}>{event.date.split(' ')[1]?.replace('-', '') ?? '21'}</Text>
        <Text style={styles.thumbnailMonth}>{event.date.split(' ')[0]}</Text>
        <View style={styles.thumbnailDot} />
      </View>
      <View style={styles.eventRowBody}>
        <View style={styles.eventRowTitleLine}>
          <Text style={styles.eventRowTitle} numberOfLines={1}>{event.title}</Text>
          <Pressable onPress={onToggleSaved} accessibilityLabel={saved ? 'Remove saved event' : 'Save event'}>
            <Text style={[styles.rowSaveIcon, saved && styles.rowSaveIconActive]}>{saved ? '♥' : '♡'}</Text>
          </Pressable>
        </View>
        <Text style={styles.eventRowOrganizer}>{event.organizer}</Text>
        <Text style={styles.eventRowPlace}>{event.place}</Text>
        <View style={styles.eventRowBottom}>
          <Text style={styles.openBadgeSmall}>●  {event.tag}</Text>
          <Text style={styles.eventRowFee}>{event.fee}</Text>
        </View>
      </View>
    </View>
  );
}

function TabItem({ label, icon, active, onPress }: { label: string; icon: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.tabItem} accessibilityRole="button" accessibilityState={{ selected: active }}>
      <Text style={[styles.tabIcon, active && styles.tabIconActive]}>{icon}</Text>
      <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{label}</Text>
    </Pressable>
  );
}

const COLORS = {
  black: '#000000',
  ink: '#000000',
  secondary: '#666666',
  canvas: '#F9F9F9',
  paper: '#FFFFFF',
  line: '#BEBEBE',
  muted: '#A8A8A8',
  surfaceMuted: '#F9F9F9',
  surfaceAccent: '#BEBEBE',
  danger: '#CF9EAC',
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.canvas },
  page: { flex: 1, backgroundColor: COLORS.canvas },
  scrollContent: { paddingHorizontal: 22, paddingTop: 12 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  eyebrow: { color: COLORS.secondary, fontSize: 10, letterSpacing: 1.5, fontWeight: '700' },
  greeting: { color: COLORS.ink, fontSize: 33, lineHeight: 37, letterSpacing: -1.2, fontWeight: '700', marginTop: 10 },
  avatar: { height: 42, width: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.surfaceAccent, borderWidth: 1, borderColor: COLORS.line },
  avatarText: { color: COLORS.black, fontSize: 13, fontWeight: '700' },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 14, marginBottom: 22 },
  pin: { color: COLORS.secondary, fontSize: 18, marginRight: 6 },
  locationText: { color: COLORS.secondary, fontSize: 13, fontWeight: '500' },
  locationChange: { marginLeft: 8, color: COLORS.black, fontSize: 12, fontWeight: '700' },
  searchBox: { height: 52, borderRadius: 15, backgroundColor: COLORS.paper, borderWidth: 1, borderColor: COLORS.line, flexDirection: 'row', alignItems: 'center', paddingLeft: 15, paddingRight: 7 },
  searchIcon: { color: COLORS.secondary, fontSize: 25, lineHeight: 30, marginRight: 9 },
  searchInput: { flex: 1, height: '100%', color: COLORS.ink, fontSize: 13 },
  filterButton: { height: 38, width: 40, borderRadius: 11, backgroundColor: COLORS.surfaceMuted, alignItems: 'center', justifyContent: 'center' },
  filterIcon: { color: COLORS.black, fontSize: 20 },
  sectionHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 27, marginBottom: 15 },
  sectionTitle: { color: COLORS.ink, fontSize: 18, letterSpacing: -0.35, fontWeight: '700' },
  sectionSub: { color: COLORS.secondary, fontSize: 12, marginTop: 4 },
  seeAll: { color: COLORS.black, fontWeight: '700', fontSize: 12 },
  categoryList: { gap: 8, paddingBottom: 25 },
  categoryChip: { paddingHorizontal: 16, height: 35, borderRadius: 20, borderWidth: 1, borderColor: COLORS.line, justifyContent: 'center', backgroundColor: COLORS.paper },
  categoryChipSelected: { backgroundColor: COLORS.black, borderColor: COLORS.black },
  categoryText: { color: COLORS.secondary, fontSize: 12, fontWeight: '600' },
  categoryTextSelected: { color: COLORS.paper },
  featuredCard: { borderRadius: 19, overflow: 'hidden', backgroundColor: COLORS.paper, borderWidth: 1, borderColor: COLORS.line, marginTop: 14 },
  featuredArt: { height: 170, backgroundColor: '#E7DFFF', overflow: 'hidden', justifyContent: 'center' },
  sunShape: { position: 'absolute', width: 148, height: 148, borderRadius: 74, right: -20, top: -28, backgroundColor: '#FFD76A', opacity: 0.96 },
  archShape: { position: 'absolute', width: 160, height: 145, borderTopLeftRadius: 100, borderTopRightRadius: 100, right: 35, bottom: -88, backgroundColor: '#FFB98D', transform: [{ rotate: '-17deg' }] },
  featuredArtTextWrap: { marginLeft: 20 },
  featuredKicker: { color: COLORS.secondary, fontSize: 9, fontWeight: '800', letterSpacing: 1.4 },
  featuredArtTitle: { color: COLORS.black, fontSize: 27, lineHeight: 29, fontWeight: '700', letterSpacing: -0.9, marginTop: 8 },
  featuredArtDate: { color: COLORS.secondary, fontSize: 9, letterSpacing: 1, fontWeight: '700', marginTop: 9 },
  featuredStamp: { position: 'absolute', right: 15, bottom: 15, width: 45, height: 45, borderRadius: 23, backgroundColor: COLORS.paper, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '10deg' }] },
  featuredStampText: { color: COLORS.black, fontSize: 10, lineHeight: 10, fontWeight: '900', textAlign: 'center', letterSpacing: 0.5 },
  featuredInfo: { paddingHorizontal: 15, paddingVertical: 13 },
  featuredInfoTop: { flexDirection: 'row', alignItems: 'center' },
  flexOne: { flex: 1 },
  eventTitle: { color: COLORS.ink, fontSize: 15, fontWeight: '700', letterSpacing: -0.2 },
  eventMeta: { color: COLORS.secondary, fontSize: 11, marginTop: 4 },
  saveButton: { width: 34, height: 34, borderRadius: 17, borderColor: COLORS.line, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  saveIcon: { color: COLORS.danger, fontSize: 19 },
  featuredBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopColor: COLORS.line, borderTopWidth: 1, marginTop: 12, paddingTop: 10 },
  openBadge: { color: COLORS.secondary, fontSize: 10, fontWeight: '700' },
  feeText: { color: COLORS.ink, fontSize: 11, fontWeight: '700' },
  upcomingHeading: { marginTop: 28, marginBottom: 13 },
  eventRow: { flexDirection: 'row', backgroundColor: COLORS.paper, borderRadius: 16, padding: 10, borderWidth: 1, borderColor: COLORS.line, marginBottom: 10 },
  eventThumbnail: { width: 85, height: 100, borderRadius: 11, padding: 9, justifyContent: 'center', alignItems: 'center', overflow: 'hidden' },
  thumbnailTop: { color: '#4F5B51', fontSize: 7, fontWeight: '800', letterSpacing: 0.6 },
  thumbnailDate: { color: '#202820', fontSize: 28, fontWeight: '700', lineHeight: 31, marginTop: 5 },
  thumbnailMonth: { color: '#4F5B51', fontSize: 9, fontWeight: '800', letterSpacing: 0.8 },
  thumbnailDot: { position: 'absolute', width: 50, height: 50, borderRadius: 25, right: -22, top: -20, backgroundColor: '#FFFFFF', opacity: 0.55 },
  eventRowBody: { flex: 1, paddingLeft: 12, paddingVertical: 2, justifyContent: 'center' },
  eventRowTitleLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eventRowTitle: { color: COLORS.ink, fontSize: 13, fontWeight: '700', flex: 1, marginRight: 8 },
  rowSaveIcon: { color: COLORS.muted, fontSize: 18 },
  rowSaveIconActive: { color: COLORS.danger },
  eventRowOrganizer: { color: COLORS.secondary, fontSize: 10, marginTop: 4 },
  eventRowPlace: { color: COLORS.secondary, fontSize: 10, marginTop: 2 },
  eventRowBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  openBadgeSmall: { color: COLORS.secondary, fontSize: 8, fontWeight: '700', flex: 1 },
  eventRowFee: { color: COLORS.ink, fontSize: 10, fontWeight: '700' },
  emptyState: { borderRadius: 16, backgroundColor: COLORS.paper, borderWidth: 1, borderColor: COLORS.line, padding: 24, alignItems: 'center' },
  emptyTitle: { color: COLORS.ink, fontSize: 15, fontWeight: '700' },
  emptyText: { color: COLORS.secondary, fontSize: 12, marginTop: 5 },
  footerSpace: { height: 12 },
  tabBar: { flexDirection: 'row', backgroundColor: COLORS.paper, borderTopWidth: 1, borderTopColor: COLORS.line, paddingTop: 9, paddingBottom: 7, justifyContent: 'space-around' },
  tabItem: { minWidth: 65, alignItems: 'center', gap: 2, paddingHorizontal: 6 },
  tabIcon: { height: 23, fontSize: 20, color: COLORS.muted, lineHeight: 23 },
  tabIconActive: { color: COLORS.black },
  tabLabel: { fontSize: 9, color: COLORS.muted, fontWeight: '600' },
  tabLabelActive: { color: COLORS.black, fontWeight: '800' },
});
