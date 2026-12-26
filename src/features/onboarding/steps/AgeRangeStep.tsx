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
const CARD_GAP = 14;
const CARD_WIDTH = (SCREEN_WIDTH - spacing.lg * 2 - CARD_GAP) / 2;

interface Props {
  selectedAgeRange: string;
  onSelect: (ageRange: string) => void;
}

const AGE_OPTIONS = [
  { id: '18-24', label: '18 – 24', tag: 'Trending & Shorts', icon: 'flower', color: '#EC4899' },
  { id: '25-31', label: '25 – 31', tag: 'Creator & Pro', icon: 'flash', color: '#38BDF8' },
  { id: '32-39', label: '32 – 39', tag: 'Movies & Docs', icon: 'fire', color: '#F97316' },
  { id: '40+', label: '40+', tag: 'Classic & News', icon: 'creation', color: '#A855F7' },
];

const AgeRangeStep = ({ selectedAgeRange, onSelect }: Props) => {
  const { colors: theme, isDarkMode } = useTheme();

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}>
      <StepHeader
        badge="EXPERIENCE"
        icon="calendar-account-outline"
        title="Select Age Range"
        subtitle="Pick a range so we can tune tips and media suggestions for you."
        accentStart="#EC4899"
        accentEnd="#8B5CF6"
      />

      <View style={styles.grid}>
        {AGE_OPTIONS.map((opt, index) => {
          const isSelected = selectedAgeRange === opt.id;
          return (
            <Animated.View
              key={opt.id}
              entering={FadeInUp.delay(index * 65).duration(340)}>
              <TouchableOpacity
                activeOpacity={0.82}
                onPress={() => onSelect(opt.id)}
                style={[
                  styles.card,
                  {
                    width: CARD_WIDTH,
                    backgroundColor: isSelected
                      ? isDarkMode
                        ? `${opt.color}26`
                        : `${opt.color}12`
                      : isDarkMode
                      ? '#111827'
                      : '#FFFFFF',
                    borderColor: isSelected
                      ? opt.color
                      : isDarkMode
                      ? '#1F2937'
                      : '#E2E8F0',
                    ...Platform.select({
                      android: { elevation: isSelected ? 7 : isDarkMode ? 0 : 1 },
                      ios: {
                        shadowColor: isSelected ? opt.color : '#000',
                        shadowOffset: { width: 0, height: isSelected ? 6 : 1 },
                        shadowOpacity: isSelected ? 0.35 : isDarkMode ? 0 : 0.06,
                        shadowRadius: isSelected ? 12 : 4,
                      },
                    }),
                  },
                ]}>
                <View style={styles.topRow}>
                  <View
                    style={[
                      styles.iconCircle,
                      {
                        backgroundColor: isSelected
                          ? opt.color
                          : isDarkMode
                          ? `${opt.color}22`
                          : `${opt.color}15`,
                      },
                    ]}>
                    <Icon
                      name={opt.icon}
                      size={26}
                      color={isSelected ? '#FFFFFF' : opt.color}
                    />
                  </View>
                  <View
                    style={[
                      styles.checkOuter,
                      {
                        backgroundColor: isSelected ? opt.color : 'transparent',
                        borderColor: isSelected
                          ? opt.color
                          : isDarkMode
                          ? '#334155'
                          : '#CBD5E1',
                      },
                    ]}>
                    {isSelected && <Icon name="check" size={13} color="#FFFFFF" />}
                  </View>
                </View>

                <Text style={[styles.label, { color: theme.text }]}>
                  {opt.label}
                </Text>
                <Text style={[styles.tag, { color: theme.textSecondary }]}>
                  {opt.tag}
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
  scrollView: {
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
    borderRadius: 22,
    borderWidth: 1.8,
    padding: 16,
    minHeight: 146,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  iconCircle: {
    width: 54,
    height: 54,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.4,
    marginBottom: 2,
  },
  tag: {
    fontSize: 12,
    fontWeight: '500',
  },
});

export default AgeRangeStep;
