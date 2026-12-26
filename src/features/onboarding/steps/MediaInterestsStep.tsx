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
  selectedInterests: string[];
  onToggle: (id: string) => void;
}

const INTERESTS = [
  { id: 'movies', label: 'Movies & TV Shows', emoji: '🎬' },
  { id: 'music', label: 'Music & MP3s', emoji: '🎵' },
  { id: 'streaming', label: 'Live Streaming', emoji: '📺' },
  { id: 'gaming', label: 'Gaming Clips', emoji: '🎮' },
  { id: 'reels', label: 'Short Videos & Reels', emoji: '📱' },
  { id: 'tech', label: 'Tutorials & Tech', emoji: '🧑‍💻' },
  { id: 'sports', label: 'Sports Highlights', emoji: '🏈' },
  { id: 'podcasts', label: 'Podcasts & Audiobooks', emoji: '🎧' },
  { id: 'animals', label: 'Cute Animals', emoji: '🐱' },
  { id: 'news', label: 'News & Documents', emoji: '📰' },
  { id: 'travel', label: 'Travel & Food Vlogs', emoji: '🍔' },
  { id: 'concerts', label: 'Concerts & Performances', emoji: '🎤' },
];

const MAX_SELECT = 5;

const MediaInterestsStep = ({ selectedInterests, onToggle }: Props) => {
  const { colors: theme, isDarkMode } = useTheme();
  const ratio = Math.min(selectedInterests.length / MAX_SELECT, 1);

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}>
      <StepHeader
        badge="INTERESTS"
        icon="sparkles"
        title="Your Media Interests"
        subtitle="Select categories you download most (up to 5)."
        accentStart="#06B6D4"
        accentEnd="#A855F7"
      />

      {/* Live Counter Bar */}
      <View
        style={[
          styles.counterCard,
          {
            backgroundColor: isDarkMode ? '#111827' : '#FFFFFF',
            borderColor: isDarkMode ? '#1F2937' : '#E2E8F0',
          },
        ]}>
        <View style={styles.counterTop}>
          <Text style={[styles.counterLabel, { color: theme.textSecondary }]}>
            Selected categories
          </Text>
          <Text style={styles.counterText}>
            {selectedInterests.length} / {MAX_SELECT}
          </Text>
        </View>
        <View
          style={[
            styles.counterTrack,
            { backgroundColor: isDarkMode ? '#1E293B' : '#E2E8F0' },
          ]}>
          <View style={[styles.counterFill, { width: `${ratio * 100}%` }]} />
        </View>
      </View>

      {/* Chips Wrap */}
      <View style={styles.chipsWrap}>
        {INTERESTS.map((item, index) => {
          const isSelected = selectedInterests.includes(item.label);
          return (
            <Animated.View
              key={item.id}
              entering={FadeInUp.delay(Math.min(index, 8) * 30).duration(280)}>
              <TouchableOpacity
                activeOpacity={0.78}
                onPress={() => onToggle(item.label)}
                style={[
                  styles.chip,
                  {
                    borderColor: isSelected
                      ? '#38BDF8'
                      : isDarkMode
                      ? '#1F2937'
                      : '#E2E8F0',
                    backgroundColor: isSelected
                      ? isDarkMode
                        ? 'rgba(37, 99, 235, 0.28)'
                        : 'rgba(37, 99, 235, 0.1)'
                      : isDarkMode
                      ? '#111827'
                      : '#FFFFFF',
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
                <Text style={styles.emojiText}>{item.emoji}</Text>
                <Text
                  style={[
                    styles.chipLabel,
                    {
                      color: isSelected
                        ? isDarkMode
                          ? '#FFFFFF'
                          : '#1D4ED8'
                        : theme.text,
                      fontWeight: isSelected ? '700' : '600',
                    },
                  ]}>
                  {item.label}
                </Text>
                {isSelected && (
                  <View style={styles.miniCheck}>
                    <Icon name="check" size={11} color="#FFFFFF" />
                  </View>
                )}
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
  counterCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    marginBottom: spacing.md,
    gap: 8,
  },
  counterTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  counterLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  counterText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#38BDF8',
  },
  counterTrack: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  counterFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: '#2563EB',
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 11,
    paddingHorizontal: 13,
    borderRadius: 999,
    borderWidth: 1.5,
  },
  emojiText: {
    fontSize: 15,
  },
  chipLabel: {
    fontSize: 13.5,
  },
  miniCheck: {
    width: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 2,
  },
});

export default MediaInterestsStep;
