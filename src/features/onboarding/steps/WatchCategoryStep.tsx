import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Platform,
} from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../../theme/useTheme';
import { spacing } from '../../../theme';
import StepHeader from '../components/StepHeader';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_GAP = 12;
const CARD_WIDTH = (SCREEN_WIDTH - spacing.lg * 2 - CARD_GAP) / 2;

interface Props {
  selectedCategories: string[];
  onSelect: (categories: string[]) => void;
}

const CATEGORIES = [
  { id: 'disney', name: 'Disney Hotstar', tag: 'Movies & Sports', icon: 'download-circle', color: '#2563EB', darkBg: '#172554' },
  { id: 'jio', name: 'Jio Cinema', tag: 'Live & Shows', icon: 'play-circle', color: '#EC4899', darkBg: '#500724' },
  { id: 'sonyliv', name: 'Sony Liv', tag: 'Originals & TV', icon: 'television-play', color: '#8B5CF6', darkBg: '#2E1065' },
  { id: 'appletv', name: 'Apple TV+', tag: '4K Cinema', icon: 'apple', color: '#64748B', darkBg: '#1E293B' },
  { id: 'netflix', name: 'Netflix', tag: 'Series & Films', icon: 'netflix', color: '#EF4444', darkBg: '#450A0A' },
  { id: 'sonysab', name: 'Sony SAB', tag: 'Family Comedy', icon: 'television-classic', color: '#F97316', darkBg: '#431407' },
];

const WatchCategoryStep = ({ selectedCategories, onSelect }: Props) => {
  const { colors: theme, isDarkMode } = useTheme();
  const selectedId = selectedCategories[0] || null;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}>
      <StepHeader
        badge="PLATFORMS"
        icon="television-play"
        title="Select Watch Category"
        subtitle="Pick your favorite streaming style for quicker access."
        accentStart="#2563EB"
        accentEnd="#EC4899"
      />

      <View style={styles.grid}>
        {CATEGORIES.map((cat, index) => {
          const isSelected = selectedId === cat.id;
          return (
            <Animated.View
              key={cat.id}
              entering={FadeInUp.delay(index * 55).duration(320)}>
              <TouchableOpacity
                activeOpacity={0.82}
                onPress={() => onSelect([cat.id])}
                style={[
                  styles.card,
                  {
                    width: CARD_WIDTH,
                    backgroundColor: isSelected
                      ? isDarkMode
                        ? `${cat.color}28`
                        : `${cat.color}10`
                      : isDarkMode
                      ? '#111827'
                      : '#FFFFFF',
                    borderColor: isSelected
                      ? cat.color
                      : isDarkMode
                      ? '#1F2937'
                      : '#E2E8F0',
                    ...Platform.select({
                      android: { elevation: isSelected ? 6 : isDarkMode ? 0 : 1 },
                      ios: {
                        shadowColor: isSelected ? cat.color : '#000',
                        shadowOffset: { width: 0, height: isSelected ? 5 : 1 },
                        shadowOpacity: isSelected ? 0.32 : isDarkMode ? 0 : 0.06,
                        shadowRadius: isSelected ? 10 : 4,
                      },
                    }),
                  },
                ]}>
                <View style={styles.cardTop}>
                  <View
                    style={[
                      styles.iconTile,
                      {
                        backgroundColor: isSelected
                          ? cat.color
                          : isDarkMode
                          ? cat.darkBg
                          : `${cat.color}16`,
                      },
                    ]}>
                    <Icon
                      name={cat.icon}
                      size={26}
                      color={isSelected ? '#FFFFFF' : cat.color}
                    />
                  </View>

                  <View
                    style={[
                      styles.checkOuter,
                      {
                        backgroundColor: isSelected ? cat.color : 'transparent',
                        borderColor: isSelected
                          ? cat.color
                          : isDarkMode
                          ? '#334155'
                          : '#CBD5E1',
                      },
                    ]}>
                    {isSelected && <Icon name="check" size={13} color="#FFFFFF" />}
                  </View>
                </View>

                <Text
                  style={[styles.cardTitle, { color: theme.text }]}
                  numberOfLines={1}>
                  {cat.name}
                </Text>
                <Text
                  style={[styles.cardTag, { color: theme.textSecondary }]}
                  numberOfLines={1}>
                  {cat.tag}
                </Text>
              </TouchableOpacity>
            </Animated.View>
          );
        })}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  container: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: CARD_GAP,
  },
  card: {
    borderRadius: 20,
    borderWidth: 1.8,
    padding: 14,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  iconTile: {
    width: 50,
    height: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: -0.2,
    marginBottom: 2,
  },
  cardTag: {
    fontSize: 12,
    fontWeight: '500',
  },
});

export default WatchCategoryStep;
