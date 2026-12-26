import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../../theme/useTheme';
import { spacing } from '../../../theme';
import StepHeader from '../components/StepHeader';

interface Props {
  selectedGender: string | null;
  onSelect: (gender: string) => void;
}

const GENDER_OPTIONS = [
  {
    id: 'Male',
    label: 'Male',
    subtitle: 'Curate action, tech, sports & more',
    icon: 'gender-male',
    color: '#2563EB',
    glow: 'rgba(37, 99, 235, 0.16)',
  },
  {
    id: 'Female',
    label: 'Female',
    subtitle: 'Curate lifestyle, music, reels & more',
    icon: 'gender-female',
    color: '#EC4899',
    glow: 'rgba(236, 72, 153, 0.16)',
  },
  {
    id: 'Other',
    label: 'Prefer not to say',
    subtitle: 'Keep recommendations broad & balanced',
    icon: 'account-star-outline',
    color: '#8B5CF6',
    glow: 'rgba(139, 92, 246, 0.16)',
  },
];

const GenderStep = ({ selectedGender, onSelect }: Props) => {
  const { colors: theme, isDarkMode } = useTheme();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}>
      <StepHeader
        badge="PROFILE"
        icon="account-heart-outline"
        title="How do you identify?"
        subtitle="Optional personalization to shape your discovery feed."
        accentStart="#2563EB"
        accentEnd="#EC4899"
      />

      <View style={styles.list}>
        {GENDER_OPTIONS.map((opt, index) => {
          const isSelected = selectedGender === opt.id;
          return (
            <Animated.View
              key={opt.id}
              entering={FadeInUp.delay(index * 70).duration(340)}>
              <TouchableOpacity
                activeOpacity={0.82}
                onPress={() => onSelect(opt.id)}
                style={[
                  styles.card,
                  {
                    backgroundColor: isSelected
                      ? isDarkMode
                        ? opt.glow
                        : `${opt.color}10`
                      : isDarkMode
                      ? '#111827'
                      : '#FFFFFF',
                    borderColor: isSelected
                      ? opt.color
                      : isDarkMode
                      ? '#1F2937'
                      : '#E2E8F0',
                    ...Platform.select({
                      android: { elevation: isSelected ? 6 : isDarkMode ? 0 : 1 },
                      ios: {
                        shadowColor: isSelected ? opt.color : '#000',
                        shadowOffset: { width: 0, height: isSelected ? 5 : 1 },
                        shadowOpacity: isSelected ? 0.32 : isDarkMode ? 0 : 0.06,
                        shadowRadius: isSelected ? 12 : 4,
                      },
                    }),
                  },
                ]}>
                <View
                  style={[
                    styles.medallion,
                    {
                      backgroundColor: isSelected
                        ? opt.color
                        : isDarkMode
                        ? `${opt.color}22`
                        : `${opt.color}14`,
                      borderColor: isSelected ? '#FFFFFF55' : `${opt.color}38`,
                    },
                  ]}>
                  <Icon
                    name={opt.icon}
                    size={28}
                    color={isSelected ? '#FFFFFF' : opt.color}
                  />
                </View>

                <View style={styles.textWrap}>
                  <Text style={[styles.label, { color: theme.text }]}>
                    {opt.label}
                  </Text>
                  <Text style={[styles.sub, { color: theme.textSecondary }]}>
                    {opt.subtitle}
                  </Text>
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
                  {isSelected && <Icon name="check" size={14} color="#FFFFFF" />}
                </View>
              </TouchableOpacity>
            </Animated.View>
          );
        })}
      </View>

      <View
        style={[
          styles.privacyNote,
          {
            backgroundColor: isDarkMode ? 'rgba(15, 23, 42, 0.7)' : '#F8FAFC',
            borderColor: isDarkMode ? '#1E293B' : '#E2E8F0',
          },
        ]}>
        <Icon name="shield-check-outline" size={16} color="#10B981" />
        <Text style={[styles.privacyText, { color: theme.textSecondary }]}>
          Your preference stays private on your device.
        </Text>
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
  list: {
    gap: 14,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1.8,
    gap: 14,
  },
  medallion: {
    width: 56,
    height: 56,
    borderRadius: 18,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
    gap: 3,
  },
  label: {
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  sub: {
    fontSize: 12.5,
    fontWeight: '500',
    lineHeight: 17,
  },
  checkOuter: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  privacyNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: spacing.lg,
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  privacyText: {
    fontSize: 12.5,
    fontWeight: '500',
  },
});

export default GenderStep;
