import { useState } from 'react';
import { Pressable, ScrollView, StatusBar, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EventCard } from '../components/EventCard';
import { FeaturedEventCard } from '../components/FeaturedEventCard';
import { useDiscoverEvents } from '../hooks/useDiscoverEvents';

export function DiscoverScreen() {
  const {
    categories,
    selectedCategory,
    setSelectedCategory,
    search,
    setSearch,
    saved,
    toggleSaved,
    visibleEvents,
  } = useDiscoverEvents();
  const [activeTab, setActiveTab] = useState('Discover');
  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <StatusBar barStyle="dark-content" />
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-[22px] pt-3"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-start justify-between">
          <View>
            <Text className="text-[10px] font-bold tracking-widest text-secondary">
              THURSDAY, JUNE 18
            </Text>
            <Text className="mt-2.5 text-[33px] font-bold leading-[37px] tracking-tight text-black">
              Find your next{'\n'}pop-up.
            </Text>
          </View>
          <Pressable
            className="h-[42px] w-[42px] items-center justify-center rounded-full border border-line bg-[#BEBEBE]"
            accessibilityLabel="Open your profile"
          >
            <Text className="text-[13px] font-bold text-black">JZ</Text>
          </Pressable>
        </View>
        <View className="mb-[22px] mt-3.5 flex-row items-center">
          <Text className="mr-1.5 text-lg text-secondary">⌖</Text>
          <Text className="text-[13px] font-medium text-secondary">Cagayan de Oro</Text>
          <Pressable className="ml-2 min-h-11 justify-center">
            <Text className="text-xs font-bold text-black">Change</Text>
          </Pressable>
        </View>
        <View className="h-[52px] flex-row items-center rounded-[15px] border border-line bg-white pl-4 pr-2">
          <Text className="mr-2 text-2xl text-secondary">⌕</Text>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search events or locations"
            placeholderTextColor="#A8A8A8"
            className="h-full flex-1 text-[13px] text-black"
            returnKeyType="search"
            accessibilityLabel="Search events or locations"
          />
          <Pressable
            className="h-[38px] w-10 items-center justify-center rounded-[11px] bg-canvas"
            accessibilityLabel="Filter events"
          >
            <Text className="text-xl text-black">☷</Text>
          </Pressable>
        </View>
        <View className="mb-4 mt-[27px] flex-row items-center justify-between">
          <View>
            <Text className="text-lg font-bold tracking-tight text-black">Explore markets</Text>
            <Text className="mt-1 text-xs text-secondary">Find a spot for your next setup</Text>
          </View>
          <Pressable className="min-h-11 justify-center">
            <Text className="text-xs font-bold text-black">See all</Text>
          </Pressable>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-2 pb-6"
        >
          {categories.map((category) => {
            const selected = category === selectedCategory;
            return (
              <Pressable
                key={category}
                onPress={() => setSelectedCategory(category)}
                className={`h-[35px] justify-center rounded-full border px-4 ${selected ? 'border-black bg-black' : 'border-line bg-white'}`}
                accessibilityRole="button"
                accessibilityState={{ selected }}
              >
                <Text
                  className={`text-xs font-semibold ${selected ? 'text-white' : 'text-secondary'}`}
                >
                  {category}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
        <Text className="text-lg font-bold tracking-tight text-black">Featured this week</Text>
        <FeaturedEventCard
          saved={saved.includes('weekend-market')}
          onToggleSaved={() => toggleSaved('weekend-market')}
        />
        <View className="mb-3 mt-7 flex-row items-center justify-between">
          <View>
            <Text className="text-lg font-bold tracking-tight text-black">Coming up</Text>
            <Text className="mt-1 text-xs text-secondary">
              {visibleEvents.length} markets to explore
            </Text>
          </View>
          <Pressable className="min-h-11 justify-center">
            <Text className="text-xs font-bold text-black">View calendar</Text>
          </Pressable>
        </View>
        {visibleEvents.length ? (
          visibleEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              saved={saved.includes(event.id)}
              onToggleSaved={() => toggleSaved(event.id)}
            />
          ))
        ) : (
          <View className="items-center rounded-2xl border border-line bg-white p-6">
            <Text className="text-[15px] font-bold text-black">No markets found</Text>
            <Text className="mt-1 text-xs text-secondary">
              Try another category or search term.
            </Text>
          </View>
        )}
        <View className="h-3" />
      </ScrollView>
      <View className="flex-row justify-around border-t border-line bg-white pb-2 pt-2">
        {[
          ['Discover', '⌂'],
          ['Saved', '♡'],
          ['My events', '▤'],
          ['Profile', '◯'],
        ].map(([label, icon]) => {
          const active = label === activeTab;
          return (
            <Pressable
              key={label}
              onPress={() => setActiveTab(label)}
              className="min-h-11 min-w-[65px] items-center justify-center px-1.5"
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
            >
              <Text
                className={`h-[23px] text-xl leading-[23px] ${active ? 'text-black' : 'text-muted'}`}
              >
                {icon}
              </Text>
              <Text
                className={`text-[9px] font-semibold ${active ? 'font-extrabold text-black' : 'text-muted'}`}
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}
