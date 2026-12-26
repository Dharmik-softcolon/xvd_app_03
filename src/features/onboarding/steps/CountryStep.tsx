import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  ListRenderItem,
  Platform,
} from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../../theme/useTheme';
import { spacing } from '../../../theme';
import { COUNTRIES, type Country } from '../data/countries';
import StepHeader from '../components/StepHeader';

interface CountryStepProps {
  selectedCountry: string | null;
  onSelect: (countryName: string) => void;
}

const ITEM_HEIGHT = 70;

const ACCENT_PALETTE = [
  '#06B6D4',
  '#2563EB',
  '#7C3AED',
  '#9333EA',
  '#0EA5E9',
  '#4F46E5',
];

const CountryStep = ({ selectedCountry, onSelect }: CountryStepProps) => {
  const { colors: theme, isDarkMode } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      c =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  const getItemLayout = useCallback(
    (_: ArrayLike<Country> | null | undefined, index: number) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * index,
      index,
    }),
    [],
  );

  const renderItem: ListRenderItem<Country> = useCallback(
    ({ item, index }) => {
      const isSelected = selectedCountry === item.name;
      const accent = ACCENT_PALETTE[index % ACCENT_PALETTE.length];

      return (
        <Animated.View entering={FadeInRight.delay(Math.min(index, 10) * 20).duration(260)}>
          <TouchableOpacity
            activeOpacity={0.78}
            onPress={() => onSelect(item.name)}
            style={[
              styles.countryCard,
              {
                backgroundColor: isSelected
                  ? isDarkMode
                    ? 'rgba(37, 99, 235, 0.2)'
                    : 'rgba(37, 99, 235, 0.08)'
                  : isDarkMode
                  ? '#111827'
                  : '#FFFFFF',
                borderColor: isSelected
                  ? '#38BDF8'
                  : isDarkMode
                  ? '#1F2937'
                  : '#E2E8F0',
                ...Platform.select({
                  android: { elevation: isSelected ? 4 : isDarkMode ? 0 : 1 },
                  ios: {
                    shadowColor: isSelected ? '#2563EB' : '#000',
                    shadowOffset: { width: 0, height: isSelected ? 3 : 1 },
                    shadowOpacity: isSelected ? 0.28 : isDarkMode ? 0 : 0.05,
                    shadowRadius: isSelected ? 8 : 3,
                  },
                }),
              },
            ]}>
            <View
              style={[
                styles.codeBadge,
                {
                  backgroundColor: isSelected
                    ? '#2563EB'
                    : isDarkMode
                    ? `${accent}26`
                    : `${accent}18`,
                  borderColor: isSelected ? '#38BDF8' : `${accent}40`,
                },
              ]}>
              <Text
                style={[
                  styles.codeText,
                  { color: isSelected ? '#FFFFFF' : isDarkMode ? '#E2E8F0' : accent },
                ]}>
                {item.code.toUpperCase()}
              </Text>
            </View>

            <View style={styles.textWrap}>
              <Text
                style={[
                  styles.countryName,
                  {
                    color: isSelected
                      ? isDarkMode
                        ? '#FFFFFF'
                        : '#1D4ED8'
                      : theme.text,
                    fontWeight: isSelected ? '700' : '600',
                  },
                ]}
                numberOfLines={1}>
                {item.name}
              </Text>
              <Text
                style={[styles.langHint, { color: theme.textSecondary }]}
                numberOfLines={1}>
                {item.languages.slice(0, 2).join(' · ') || 'Global Region'}
              </Text>
            </View>

            <View
              style={[
                styles.checkOuter,
                {
                  backgroundColor: isSelected ? '#2563EB' : 'transparent',
                  borderColor: isSelected
                    ? '#38BDF8'
                    : isDarkMode
                    ? '#334155'
                    : '#CBD5E1',
                },
              ]}>
              {isSelected && <Icon name="check" size={14} color="#FFFFFF" />}
            </View>
          </TouchableOpacity>
        </Animated.View>
      );
    },
    [selectedCountry, onSelect, theme, isDarkMode],
  );

  const keyExtractor = useCallback((item: Country) => item.code, []);

  return (
    <View style={styles.container}>
      <StepHeader
        badge="REGION"
        icon="earth"
        title="Where are you from?"
        subtitle="We optimize server routing and local recommendations for your region."
        accentStart="#06B6D4"
        accentEnd="#2563EB"
      />

      <View
        style={[
          styles.searchBar,
          {
            backgroundColor: isDarkMode ? '#0F172A' : '#FFFFFF',
            borderColor: isDarkMode ? '#1E293B' : '#CBD5E1',
          },
        ]}>
        <View
          style={[
            styles.searchIconWrap,
            {
              backgroundColor: isDarkMode
                ? 'rgba(56, 189, 248, 0.14)'
                : 'rgba(37, 99, 235, 0.08)',
            },
          ]}>
          <Icon name="magnify" size={18} color={isDarkMode ? '#38BDF8' : '#2563EB'} />
        </View>
        <TextInput
          style={[styles.searchInput, { color: theme.text }]}
          placeholder="Search country or code (e.g. US, IN)..."
          placeholderTextColor={theme.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCorrect={false}
          returnKeyType="search"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Icon name="close-circle" size={18} color={theme.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        getItemLayout={getItemLayout}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Icon name="map-search-outline" size={36} color={theme.textSecondary} />
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              No countries match "{searchQuery}"
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1.5,
    paddingHorizontal: 10,
    height: 50,
    marginBottom: spacing.sm + 4,
    gap: 10,
  },
  searchIconWrap: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    paddingVertical: 0,
  },
  listContent: {
    paddingBottom: spacing.xl,
    gap: 9,
  },
  countryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderRadius: 16,
    borderWidth: 1.5,
    gap: 12,
    minHeight: 61,
  },
  codeBadge: {
    width: 42,
    height: 42,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  codeText: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  textWrap: {
    flex: 1,
    gap: 2,
  },
  countryName: {
    fontSize: 15,
  },
  langHint: {
    fontSize: 12,
    fontWeight: '500',
  },
  checkOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl,
    gap: 8,
  },
  emptyText: {
    fontSize: 14,
    fontWeight: '500',
  },
});

export default CountryStep;
