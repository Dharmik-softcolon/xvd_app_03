import React, { useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ListRenderItem,
  Platform,
} from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../../theme/useTheme';
import { spacing } from '../../../theme';
import { LANGUAGES, type Language } from '../data/languages';
import { COUNTRIES } from '../data/countries';
import StepHeader from '../components/StepHeader';

interface LanguageStepProps {
  selectedCountry: string | null;
  selectedLanguage: string | null;
  onSelect: (languageName: string) => void;
}

type DataItem =
  | { type: 'header'; label: string; isSuggested?: boolean }
  | { type: 'item'; lang: Language; isSuggested?: boolean };

const LanguageStep = ({
  selectedCountry,
  selectedLanguage,
  onSelect,
}: LanguageStepProps) => {
  const { colors: theme, isDarkMode } = useTheme();

  const suggestedNames = useMemo(() => {
    if (!selectedCountry) return [];
    const country = COUNTRIES.find(c => c.name === selectedCountry);
    return country ? country.languages : [];
  }, [selectedCountry]);

  const suggested = useMemo(
    () => LANGUAGES.filter(l => suggestedNames.includes(l.name)),
    [suggestedNames],
  );

  const others = useMemo(
    () => LANGUAGES.filter(l => !suggestedNames.includes(l.name)),
    [suggestedNames],
  );

  const data: DataItem[] = useMemo(
    () => [
      ...(suggested.length > 0
        ? [{ type: 'header' as const, label: 'RECOMMENDED FOR YOU', isSuggested: true }]
        : []),
      ...suggested.map(l => ({ type: 'item' as const, lang: l, isSuggested: true })),
      ...(others.length > 0
        ? [{ type: 'header' as const, label: 'ALL LANGUAGES' }]
        : []),
      ...others.map(l => ({ type: 'item' as const, lang: l })),
    ],
    [suggested, others],
  );

  const renderItem: ListRenderItem<DataItem> = useCallback(
    ({ item, index }) => {
      if (item.type === 'header') {
        return (
          <View style={styles.sectionHeaderRow}>
            {item.isSuggested && (
              <Icon name="star-four-points" size={12} color="#38BDF8" />
            )}
            <Text
              style={[
                styles.sectionHeader,
                { color: item.isSuggested ? '#38BDF8' : theme.textSecondary },
              ]}>
              {item.label}
            </Text>
          </View>
        );
      }

      const { lang, isSuggested } = item;
      const isSelected = selectedLanguage === lang.name;

      return (
        <Animated.View entering={FadeInRight.delay(Math.min(index, 10) * 18).duration(260)}>
          <TouchableOpacity
            activeOpacity={0.78}
            onPress={() => onSelect(lang.name)}
            style={[
              styles.langCard,
              {
                backgroundColor: isSelected
                  ? isDarkMode
                    ? 'rgba(139, 92, 246, 0.2)'
                    : 'rgba(124, 58, 237, 0.08)'
                  : isDarkMode
                  ? '#111827'
                  : '#FFFFFF',
                borderColor: isSelected
                  ? '#8B5CF6'
                  : isSuggested
                  ? isDarkMode
                    ? 'rgba(56, 189, 248, 0.35)'
                    : 'rgba(37, 99, 235, 0.25)'
                  : isDarkMode
                  ? '#1F2937'
                  : '#E2E8F0',
                ...Platform.select({
                  android: { elevation: isSelected ? 4 : isDarkMode ? 0 : 1 },
                  ios: {
                    shadowColor: isSelected ? '#8B5CF6' : '#000',
                    shadowOffset: { width: 0, height: isSelected ? 3 : 1 },
                    shadowOpacity: isSelected ? 0.28 : isDarkMode ? 0 : 0.05,
                    shadowRadius: isSelected ? 8 : 3,
                  },
                }),
              },
            ]}>
            <View
              style={[
                styles.scriptBadge,
                {
                  backgroundColor: isSelected
                    ? '#7C3AED'
                    : isDarkMode
                    ? 'rgba(139, 92, 246, 0.16)'
                    : 'rgba(124, 58, 237, 0.08)',
                },
              ]}>
              <Text
                style={[
                  styles.scriptGlyph,
                  { color: isSelected ? '#FFFFFF' : isDarkMode ? '#C4B5FD' : '#6D28D9' },
                ]}>
                {lang.nativeName.slice(0, 2)}
              </Text>
            </View>

            <View style={styles.langText}>
              <Text
                style={[
                  styles.langName,
                  {
                    color: isSelected
                      ? isDarkMode
                        ? '#FFFFFF'
                        : '#6D28D9'
                      : theme.text,
                    fontWeight: isSelected ? '700' : '600',
                  },
                ]}>
                {lang.name}
              </Text>
              <Text style={[styles.nativeName, { color: theme.textSecondary }]}>
                {lang.nativeName}
              </Text>
            </View>

            <View
              style={[
                styles.checkOuter,
                {
                  backgroundColor: isSelected ? '#7C3AED' : 'transparent',
                  borderColor: isSelected
                    ? '#A78BFA'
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
    [selectedLanguage, onSelect, theme, isDarkMode],
  );

  const keyExtractor = useCallback(
    (item: DataItem, index: number) =>
      item.type === 'header' ? `hdr-${item.label}-${index}` : item.lang.code,
    [],
  );

  return (
    <View style={styles.container}>
      <StepHeader
        badge="LANGUAGE"
        icon="translate"
        title="Choose your language"
        subtitle="Personalize menus, video detection tips, and download labels."
        accentStart="#38BDF8"
        accentEnd="#9333EA"
      />

      <FlatList
        data={data}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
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
  listContent: {
    paddingBottom: spacing.xl,
    gap: 9,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
    marginBottom: 2,
    paddingHorizontal: 2,
  },
  sectionHeader: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  langCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 11,
    borderRadius: 16,
    borderWidth: 1.5,
    gap: 12,
  },
  scriptBadge: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scriptGlyph: {
    fontSize: 15,
    fontWeight: '800',
  },
  langText: {
    flex: 1,
    gap: 2,
  },
  langName: {
    fontSize: 15,
  },
  nativeName: {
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
});

export default LanguageStep;
