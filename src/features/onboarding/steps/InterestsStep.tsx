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
  selectedInterests: string[];
  onSelect: (interests: string[]) => void;
}

const DOWNLOADERS = [
  { id: 'all', name: 'All Downloader', tag: 'Universal HD', icon: 'download-circle', color: '#2563EB', darkBg: '#172554', full: true },
  { id: 'fb', name: 'FB Downloader', tag: 'Reels & Videos', icon: 'facebook', color: '#1877F2', darkBg: '#172554' },
  { id: 'insta', name: 'Insta Downloader', tag: 'Stories & Reels', icon: 'instagram', color: '#E4405F', darkBg: '#4C0519' },
  { id: 'wa', name: 'Status Saver', tag: 'HD Photos & Clips', icon: 'whatsapp', color: '#22C55E', darkBg: '#052E16' },
  { id: 'pin', name: 'Pinterest Saver', tag: 'Pins & Boards', icon: 'pinterest', color: '#E60023', darkBg: '#450A0A' },
  { id: 'tt', name: 'TikTok Saver', tag: 'No Watermark', icon: 'music-note', color: '#06B6D4', darkBg: '#083344' },
  { id: 'tw', name: 'Twitter / X', tag: 'Clips & GIFs', icon: 'twitter', color: '#38BDF8', darkBg: '#0C4A6E' },
];

const InterestsStep = ({ selectedInterests, onSelect }: Props) => {
  const { colors: theme, isDarkMode } = useTheme();
  const selectedId = selectedInterests[0] || null;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}>
      <StepHeader
        badge="DOWNLOADER"
        icon="cloud-download-outline"
        title="Choose Download Mode"
        subtitle="Select your primary source for instant one-tap video saving."
        accentStart="#06B6D4"
        accentEnd="#9333EA"
      />

      <View style={styles.grid}>
        {DOWNLOADERS.map((cat, index) => {
          const isSelected = selectedId === cat.id;
          return (
            <Animated.View
              key={cat.id}
              entering={FadeInUp.delay(index * 45).duration(300)}
              style={cat.full ? styles.fullWrap : undefined}>
              <TouchableOpacity
                activeOpacity={0.82}
                onPress={() => onSelect([cat.id])}
                style={[
                  cat.full ? styles.featuredCard : styles.card,
                  {
                    width: cat.full ? '100%' : CARD_WIDTH,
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
                        shadowOffset: { width: 0, height: isSelected ? 4 : 1 },
                        shadowOpacity: isSelected ? 0.3 : isDarkMode ? 0 : 0.06,
                        shadowRadius: isSelected ? 10 : 4,
                      },
                    }),
                  },
                ]}>
                {cat.full ? (
                  <>
                    <View
                      style={[
                        styles.featuredIcon,
                        {
                          backgroundColor: isSelected
                            ? cat.color
                            : isDarkMode
                            ? cat.darkBg
                            : `${cat.color}18`,
                        },
                      ]}>
                      <Icon
                        name={cat.icon}
                        size={28}
                        color={isSelected ? '#FFFFFF' : cat.color}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <View style={styles.featuredBadgeRow}>
                        <Text style={[styles.cardTitle, { color: theme.text }]}>
                          {cat.name}
                        </Text>
                        <View style={styles.popularPill}>
                          <Text style={styles.popularText}>POPULAR</Text>
                        </View>
                      </View>
                      <Text style={[styles.cardTag, { color: theme.textSecondary }]}>
                        {cat.tag} · All supported sites in one place
                      </Text>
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
                  </>
                ) : (
                  <>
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
                          size={24}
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
                  </>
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
  fullWrap: {
    width: '100%',
  },
  featuredCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1.8,
    padding: 14,
    gap: 12,
  },
  featuredIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  popularPill: {
    backgroundColor: 'rgba(6, 182, 212, 0.16)',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  popularText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#06B6D4',
    letterSpacing: 0.7,
  },
  card: {
    borderRadius: 20,
    borderWidth: 1.8,
    padding: 13,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  iconTile: {
    width: 46,
    height: 46,
    borderRadius: 15,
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
    fontSize: 14.5,
    fontWeight: '800',
    letterSpacing: -0.2,
    marginBottom: 2,
  },
  cardTag: {
    fontSize: 11.5,
    fontWeight: '500',
  },
});

export default InterestsStep;
