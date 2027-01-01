import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Check, LocateFixed, MapPin, Search, X } from 'lucide-react-native';
import { AppIcon } from '@/components/ui/AppIcon';
import { colors } from '@/constants/theme';
import { locationCatalog, toSelectedLocation } from '../data/locationCatalog';
import { detectCurrentCity } from '../services/currentLocation';
import type { SelectedLocation } from '../types';

function normalize(value: string): string {
  return value.trim().toLocaleLowerCase();
}

export function LocationForm({
  initialCityId,
  onChange,
}: {
  initialCityId: string;
  onChange: (selection: SelectedLocation | null) => void;
}) {
  const initialCity = locationCatalog.cities.find((city) => city.id === initialCityId);
  const [countryId, setCountryId] = useState(locationCatalog.country.id);
  const [countryQuery, setCountryQuery] = useState('');
  const [isCountryFocused, setIsCountryFocused] = useState(false);
  const [regionId, setRegionId] = useState(initialCity?.regionId ?? '');
  const [cityId, setCityId] = useState(initialCity?.id ?? '');
  const [regionQuery, setRegionQuery] = useState('');
  const [cityQuery, setCityQuery] = useState('');
  const [isRegionFocused, setIsRegionFocused] = useState(false);
  const [isCityFocused, setIsCityFocused] = useState(false);
  const [isFindingLocation, setIsFindingLocation] = useState(false);
  const [locationMessage, setLocationMessage] = useState('');

  const countrySelected = countryId === locationCatalog.country.id;
  const selectedRegion = locationCatalog.regions.find((region) => region.id === regionId);
  const selectedCity = locationCatalog.cities.find((city) => city.id === cityId);
  const countries = useMemo(() => {
    const query = normalize(countryQuery);
    if (!isCountryFocused || (query && !normalize(locationCatalog.country.name).includes(query))) {
      return [];
    }
    return [locationCatalog.country];
  }, [countryQuery, isCountryFocused]);
  const regions = useMemo(() => {
    const query = normalize(regionQuery);
    if (!countrySelected || (!query && !isRegionFocused)) return [];
    return locationCatalog.regions.filter(
      (region) => !query || normalize(region.name).includes(query),
    );
  }, [countrySelected, isRegionFocused, regionQuery]);
  const cities = useMemo(() => {
    const query = normalize(cityQuery);
    if (!countrySelected || !regionId || (!query && !isCityFocused)) return [];
    return locationCatalog.cities.filter(
      (city) =>
        city.regionId === regionId &&
        (!query || normalize(`${city.name} ${city.province ?? ''}`).includes(query)),
    );
  }, [cityQuery, countrySelected, isCityFocused, regionId]);

  async function findCurrentLocation() {
    setIsFindingLocation(true);
    setLocationMessage('');
    const result = await detectCurrentCity();
    setIsFindingLocation(false);
    if (result.status === 'matched') {
      const { city } = result.match;
      Keyboard.dismiss();
      setCountryId(locationCatalog.country.id);
      setCountryQuery('');
      setRegionId(city.regionId);
      setCityId(city.id);
      setRegionQuery('');
      setCityQuery('');
      onChange(toSelectedLocation(city, 'gps'));
      setLocationMessage(`Nearby city found: ${city.name}.`);
      return;
    }
    if (result.status === 'permission-denied') {
      setLocationMessage('Location permission is off. Choose your city from the list instead.');
      return;
    }
    if (result.status === 'no-nearby-city') {
      setLocationMessage('No supported city was found nearby. Choose a city from the list.');
      return;
    }
    setLocationMessage('Could not read your location. Please choose a city from the list.');
  }

  function chooseCountry(nextCountryId: string) {
    Keyboard.dismiss();
    setCountryId(nextCountryId);
    setCountryQuery('');
    setRegionId('');
    setCityId('');
    setRegionQuery('');
    setCityQuery('');
    onChange(null);
    setLocationMessage('');
  }

  function clearCountry() {
    Keyboard.dismiss();
    setCountryId('');
    setCountryQuery('');
    setRegionId('');
    setCityId('');
    setRegionQuery('');
    setCityQuery('');
    onChange(null);
    setLocationMessage('');
  }

  function chooseRegion(nextRegionId: string) {
    Keyboard.dismiss();
    setRegionId(nextRegionId);
    setCityId('');
    setRegionQuery('');
    setCityQuery('');
    onChange(null);
    setLocationMessage('');
  }

  function clearRegion() {
    Keyboard.dismiss();
    setRegionId('');
    setCityId('');
    setRegionQuery('');
    setCityQuery('');
    onChange(null);
    setLocationMessage('');
  }

  function chooseCity(nextCityId: string) {
    Keyboard.dismiss();
    setCityId(nextCityId);
    setCityQuery('');
    const city = locationCatalog.cities.find((entry) => entry.id === nextCityId);
    onChange(city ? toSelectedLocation(city, 'manual') : null);
  }

  function clearCity() {
    Keyboard.dismiss();
    setCityId('');
    setCityQuery('');
    onChange(null);
  }

  return (
    <View>
      <Pressable
        onPress={() => void findCurrentLocation()}
        disabled={isFindingLocation}
        className="mb-5 min-h-[54px] flex-row items-center rounded-2xl bg-black px-4"
        accessibilityRole="button"
        accessibilityLabel="Use my current location"
      >
        {isFindingLocation ? (
          <ActivityIndicator color="white" />
        ) : (
          <AppIcon icon={LocateFixed} color="white" size={18} />
        )}
        <Text className="ml-3 text-sm font-bold text-white">
          {isFindingLocation ? 'Finding nearby city…' : 'Use my current location'}
        </Text>
      </Pressable>
      {locationMessage ? (
        <Text className="-mt-3 mb-4 text-xs leading-5 text-secondary">{locationMessage}</Text>
      ) : null}

      <Text className="mb-2 text-xs font-bold text-secondary">COUNTRY</Text>
      <View className="mb-2 min-h-[50px] flex-row items-center rounded-xl border border-line bg-white px-3">
        {countrySelected ? (
          <Text className="flex-1 px-1 text-sm font-semibold text-black">
            {locationCatalog.country.name}
          </Text>
        ) : (
          <TextInput
            value={countryQuery}
            onChangeText={setCountryQuery}
            onFocus={() => setIsCountryFocused(true)}
            onBlur={() => setIsCountryFocused(false)}
            placeholder="Search countries"
            placeholderTextColor={colors.muted}
            className="h-full flex-1 px-1 text-sm text-black"
            accessibilityLabel="Search countries"
            autoCapitalize="none"
          />
        )}
        {countrySelected || countryQuery.length > 0 ? (
          <Pressable
            onPress={countrySelected ? clearCountry : () => setCountryQuery('')}
            className="min-h-11 min-w-11 items-center justify-center"
            accessibilityRole="button"
            accessibilityLabel={
              countrySelected ? 'Clear country selection' : 'Clear country search'
            }
          >
            <AppIcon icon={X} size={16} color={colors.secondary} />
          </Pressable>
        ) : null}
      </View>
      {!countrySelected && countries.length > 0 ? (
        <View className="mb-5 rounded-xl border border-line bg-white">
          {countries.map((country) => (
            <Pressable
              key={country.id}
              onPress={() => chooseCountry(country.id)}
              className="min-h-11 flex-row items-center justify-between px-4"
              accessibilityRole="button"
            >
              <Text className="text-sm text-secondary">{country.name}</Text>
            </Pressable>
          ))}
        </View>
      ) : null}

      <Text className="mb-2 text-xs font-bold text-secondary">REGION</Text>
      <View
        className={`mb-2 h-12 flex-row items-center rounded-xl border border-line px-3 ${countrySelected ? 'bg-white' : 'bg-[#F1F1F1]'}`}
      >
        <AppIcon icon={Search} color={colors.muted} size={17} />
        <TextInput
          value={regionQuery}
          onChangeText={setRegionQuery}
          onFocus={() => setIsRegionFocused(true)}
          onBlur={() => setIsRegionFocused(false)}
          placeholder={selectedRegion?.name ?? 'Search regions'}
          placeholderTextColor={selectedRegion ? colors.black : colors.muted}
          editable={countrySelected}
          className="ml-2 h-full flex-1 text-sm text-black"
          accessibilityLabel="Search regions"
          autoCapitalize="none"
        />
        {regionId || regionQuery.length > 0 ? (
          <Pressable
            onPress={regionId ? clearRegion : () => setRegionQuery('')}
            className="min-h-11 min-w-11 items-center justify-center"
            accessibilityRole="button"
            accessibilityLabel={regionId ? 'Clear region selection' : 'Clear region search'}
          >
            <AppIcon icon={X} size={16} color={colors.secondary} />
          </Pressable>
        ) : null}
      </View>
      {regions.length > 0 ? (
        <View className="mb-5 max-h-44 rounded-xl border border-line bg-white">
          <ScrollView nestedScrollEnabled keyboardShouldPersistTaps="handled">
            {regions.map((region, index) => {
              const selected = region.id === regionId;
              return (
                <Pressable
                  key={region.id}
                  onPress={() => chooseRegion(region.id)}
                  className={`min-h-11 flex-row items-center justify-between px-4 ${index < regions.length - 1 ? 'border-b border-line' : ''} ${selected ? 'bg-[#F4F1EE]' : ''}`}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                >
                  <Text
                    className={`text-sm ${selected ? 'font-bold text-black' : 'text-secondary'}`}
                  >
                    {region.name}
                  </Text>
                  {selected ? <AppIcon icon={Check} size={16} /> : null}
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      ) : null}

      <Text className="mb-2 text-xs font-bold text-secondary">CITY OR MUNICIPALITY</Text>
      <View
        className={`h-12 flex-row items-center rounded-xl border border-line px-3 ${countrySelected && regionId ? 'bg-white' : 'bg-[#F1F1F1]'}`}
      >
        <AppIcon icon={MapPin} color={colors.muted} size={17} />
        <TextInput
          value={cityQuery}
          onChangeText={setCityQuery}
          onFocus={() => setIsCityFocused(true)}
          onBlur={() => setIsCityFocused(false)}
          placeholder={
            countrySelected && regionId
              ? (selectedCity?.name ?? 'Search cities and municipalities')
              : 'Select a region first'
          }
          placeholderTextColor={selectedCity ? colors.black : colors.muted}
          editable={countrySelected && Boolean(regionId)}
          className="ml-2 h-full flex-1 text-sm text-black"
          accessibilityLabel="Search cities and municipalities"
          autoCapitalize="none"
        />
        {cityId || cityQuery.length > 0 ? (
          <Pressable
            onPress={cityId ? clearCity : () => setCityQuery('')}
            className="min-h-11 min-w-11 items-center justify-center"
            accessibilityRole="button"
            accessibilityLabel={cityId ? 'Clear city selection' : 'Clear city search'}
          >
            <AppIcon icon={X} size={16} color={colors.secondary} />
          </Pressable>
        ) : null}
      </View>
      {cities.length > 0 ? (
        <View className="mt-2 max-h-64 rounded-xl border border-line bg-white">
          <ScrollView nestedScrollEnabled keyboardShouldPersistTaps="handled">
            {cities.map((city, index) => {
              const selected = city.id === cityId;
              return (
                <Pressable
                  key={city.id}
                  onPress={() => chooseCity(city.id)}
                  className={`min-h-[54px] flex-row items-center justify-between px-4 py-2 ${index < cities.length - 1 ? 'border-b border-line' : ''} ${selected ? 'bg-[#F4F1EE]' : ''}`}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                >
                  <View className="flex-1">
                    <Text
                      className={`text-sm ${selected ? 'font-bold text-black' : 'text-secondary'}`}
                    >
                      {city.name}
                    </Text>
                    {city.province ? (
                      <Text className="mt-0.5 text-[10px] text-muted">{city.province}</Text>
                    ) : null}
                  </View>
                  {selected ? <AppIcon icon={Check} size={16} /> : null}
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      ) : null}
    </View>
  );
}
