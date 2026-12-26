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
const MAX_SELECT = 3;

interface Props {
  selectedStreaming: string[];
  onToggle: (id: string) => void;
}

const STREAMING_SERVICES = [
  { id: 'Hotstar', label: 'Hotstar', icon: 'television-play', color: '#3B82F6', darkBg: '#172554' },
  { id: 'Prime Video', label: 'Prime Video', icon: 'play', color: '#06B6D4', darkBg: '#083344' },
  { id: 'SonyLIV', label: 'SonyLIV', icon: 'television-ambient-light', color: '#A855F7', darkBg: '#3B0764' },
  { id: 'JioCinema', label: 'JioCinema', icon: 'filmstrip', color: '#EC4899', darkBg: '#500724' },
  { id: 'Apple TV+', label: 'Apple TV+', icon: 'apple', color: '#94A3B8', darkBg: '#1E293B' },
  { id: 'Netflix', label: 'Netflix', icon: 'movie-open', color: '#EF4444', darkBg: '#450A0A' },
];

const StreamingFavouritesStep = ({ selectedStreaming, onToggle }: Props) => {
  const { colors: theme, isDarkMode } = useTheme();
  const ratio = Math.min(selectedStreaming.length / MAX_SELECT, 1);

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}>
      <StepHeader
        badge="STREAMING"
        icon="play-box-multiple-outline"
        title="Streaming Favourites"
        subtitle="Which services do you watch most? Pick up to 3."
        accentStart="#2563EB"
        accentEnd="#9333EA"
      />

      {/* Counter Progress Bar */}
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
            Favourite services
          </Text>
          <Text style={styles.counterText}>
            {selectedStreaming.length} / {MAX_SELECT}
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

      {/* 2x3 Grid */}
      <View style={styles.grid}>
        {STREAMING_SERVICES.map((service, index) => {
          const isSelected = selectedStreaming.includes(service.id);
          return (
            <Animated.View
              key={service.id}
              entering={FadeInUp.delay(index * 50).duration(300)}>
              <TouchableOpacity
                activeOpacity={0.82}
                onPress={() => onToggle(service.id)}
                style={[
                  styles.card,
                  {
                    width: CARD_WIDTH,
                    backgroundColor: isSelected
                      ? isDarkMode
                        ? `${service.color}28`
                        : `${service.color}12`
                      : isDarkMode
                      ? '#111827'
                      : '#FFFFFF',
                    borderColor: isSelected
                      ? service.color
                      : isDarkMode
                      ? '#1F2937'
                      : '#E2E8F0',
                    ...Platform.select({
                      android: { elevation: isSelected ? 6 : isDarkMode ? 0 : 1 },
                      ios: {
                        shadowColor: isSelected ? service.color : '#000',
                        shadowOffset: { width: 0, height: isSelected ? 5 : 1 },
                        shadowOpacity: isSelected ? 0.3 : isDarkMode ? 0 : 0.06,
                        shadowRadius: isSelected ? 10 : 4,
                      },
                    }),
                  },
                ]}>
                <View style={styles.topRow}>
                  <View
                    style={[
                      styles.iconTile,
                      {
                        backgroundColor: isSelected
                          ? service.color
                          : isDarkMode
                          ? service.darkBg
                          : `${service.color}16`,
                      },
                    ]}>
                    <Icon
                      name={service.icon}
                      size={24}
                      color={isSelected ? '#FFFFFF' : service.color}
                    />
                  </View>
                  <View
                    style={[
                      styles.checkOuter,
                      {
                        backgroundColor: isSelected ? service.color : 'transparent',
                        borderColor: isSelected
                          ? service.color
                          : isDarkMode
                          ? '#334155'
                          : '#CBD5E1',
                      },
                    ]}>
                    {isSelected && <Icon name="check" size={13} color="#FFFFFF" />}
                  </View>
                </View>

                <Text
                  style={[styles.cardLabel, { color: theme.text }]}
                  numberOfLines={1}>
                  {service.label}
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
    color: '#A855F7',
  },
  counterTrack: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  counterFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: '#9333EA',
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
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  iconTile: {
    width: 48,
    height: 48,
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
  cardLabel: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
});

export default StreamingFavouritesStep;
