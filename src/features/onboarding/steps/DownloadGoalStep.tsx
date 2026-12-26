import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../../theme/useTheme';
import { spacing } from '../../../theme';
import StepHeader from '../components/StepHeader';

interface Props {
  selectedGoal: string;
  onSelect: (goal: string) => void;
}

const GOALS = [
  { id: 'Watch Offline', title: 'Watch Offline', subtitle: 'Flights, commute & no-signal moments', icon: 'airplane', color: '#06B6D4' },
  { id: 'Personal Vault', title: 'Personal Vault', subtitle: 'Keep favorites forever, neatly saved', icon: 'shield-lock-outline', color: '#2563EB' },
  { id: 'Share Faster', title: 'Share Faster', subtitle: 'Download once, send to friends easily', icon: 'tray-arrow-up', color: '#6366F1' },
  { id: 'Create & Remix', title: 'Create & Remix', subtitle: 'Clips ready for edits and social posts', icon: 'magic-staff', color: '#A855F7' },
  { id: 'Learn Anytime', title: 'Learn Anytime', subtitle: 'Tutorials & courses on your schedule', icon: 'school-outline', color: '#10B981' },
  { id: 'Archive Backup', title: 'Archive Backup', subtitle: 'Protect videos before they disappear', icon: 'cloud-outline', color: '#F59E0B' },
];

const DownloadGoalStep = ({ selectedGoal, onSelect }: Props) => {
  const { colors: theme, isDarkMode } = useTheme();

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}>
      <StepHeader
        badge="GOAL"
        icon="target"
        title="Your Download Goal"
        subtitle="Tell us how you use saved videos so we can tune smart defaults."
        accentStart="#06B6D4"
        accentEnd="#2563EB"
      />

      <View style={styles.list}>
        {GOALS.map((goal, index) => {
          const isSelected = selectedGoal === goal.id;
          return (
            <Animated.View
              key={goal.id}
              entering={FadeInUp.delay(index * 45).duration(300)}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => onSelect(goal.id)}
                style={[
                  styles.itemCard,
                  {
                    borderColor: isSelected
                      ? goal.color
                      : isDarkMode
                      ? '#1F2937'
                      : '#E2E8F0',
                    backgroundColor: isSelected
                      ? isDarkMode
                        ? `${goal.color}22`
                        : `${goal.color}10`
                      : isDarkMode
                      ? '#111827'
                      : '#FFFFFF',
                    ...Platform.select({
                      android: { elevation: isSelected ? 5 : isDarkMode ? 0 : 1 },
                      ios: {
                        shadowColor: isSelected ? goal.color : '#000',
                        shadowOffset: { width: 0, height: isSelected ? 4 : 1 },
                        shadowOpacity: isSelected ? 0.28 : isDarkMode ? 0 : 0.05,
                        shadowRadius: isSelected ? 10 : 3,
                      },
                    }),
                  },
                ]}>
                <View
                  style={[
                    styles.iconTile,
                    {
                      backgroundColor: isSelected
                        ? goal.color
                        : isDarkMode
                        ? `${goal.color}22`
                        : `${goal.color}14`,
                    },
                  ]}>
                  <Icon
                    name={goal.icon}
                    size={22}
                    color={isSelected ? '#FFFFFF' : goal.color}
                  />
                </View>

                <View style={styles.textWrap}>
                  <Text style={[styles.itemTitle, { color: theme.text }]}>
                    {goal.title}
                  </Text>
                  <Text style={[styles.itemSub, { color: theme.textSecondary }]}>
                    {goal.subtitle}
                  </Text>
                </View>

                <View
                  style={[
                    styles.checkOuter,
                    {
                      backgroundColor: isSelected ? goal.color : 'transparent',
                      borderColor: isSelected
                        ? goal.color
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
  list: {
    gap: 10,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 13,
    borderRadius: 18,
    borderWidth: 1.8,
    gap: 13,
  },
  iconTile: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
    gap: 2,
  },
  itemTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  itemSub: {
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

export default DownloadGoalStep;
