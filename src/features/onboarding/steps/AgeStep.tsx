import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../../theme/useTheme';
import { spacing } from '../../../theme';
import StepHeader from '../components/StepHeader';

interface Props {
  selectedAge: string | null;
  onSelect: (age: string) => void;
}

const AGE_OPTIONS = [
  { id: '13-17', label: '13 – 17', subtitle: 'Teens & students', icon: 'school-outline', color: '#06B6D4' },
  { id: '18-24', label: '18 – 24', subtitle: 'College & early career', icon: 'rocket-launch-outline', color: '#2563EB' },
  { id: '25-34', label: '25 – 34', subtitle: 'Young professionals', icon: 'lightning-bolt-outline', color: '#6366F1' },
  { id: '35-44', label: '35 – 44', subtitle: 'Experienced creators', icon: 'briefcase-outline', color: '#8B5CF6' },
  { id: '45+', label: '45+', subtitle: 'Classic media lovers', icon: 'crown-outline', color: '#A855F7' },
];

const AgeStep = ({ selectedAge, onSelect }: Props) => {
  const { colors: theme, isDarkMode } = useTheme();

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}>
      <StepHeader
        badge="PERSONALIZE"
        icon="account-clock-outline"
        title="What is your age group?"
        subtitle="Helps us tailor video recommendations and smart defaults."
        accentStart="#06B6D4"
        accentEnd="#6366F1"
      />

      <View style={styles.list}>
        {AGE_OPTIONS.map((opt, index) => {
          const isSelected = selectedAge === opt.id;
          return (
            <Animated.View
              key={opt.id}
              entering={FadeInUp.delay(index * 55).duration(320)}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => onSelect(opt.id)}
                style={[
                  styles.card,
                  {
                    backgroundColor: isSelected
                      ? isDarkMode
                        ? `${opt.color}24`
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
                      android: { elevation: isSelected ? 5 : isDarkMode ? 0 : 1 },
                      ios: {
                        shadowColor: isSelected ? opt.color : '#000',
                        shadowOffset: { width: 0, height: isSelected ? 4 : 1 },
                        shadowOpacity: isSelected ? 0.3 : isDarkMode ? 0 : 0.06,
                        shadowRadius: isSelected ? 10 : 3,
                      },
                    }),
                  },
                ]}>
                <View
                  style={[
                    styles.iconCircle,
                    {
                      backgroundColor: isSelected
                        ? opt.color
                        : isDarkMode
                        ? `${opt.color}22`
                        : `${opt.color}14`,
                    },
                  ]}>
                  <Icon
                    name={opt.icon}
                    size={22}
                    color={isSelected ? '#FFFFFF' : opt.color}
                  />
                </View>

                <View style={styles.textWrap}>
                  <Text
                    style={[
                      styles.ageLabel,
                      { color: theme.text },
                    ]}>
                    {opt.label}
                  </Text>
                  <Text style={[styles.ageSub, { color: theme.textSecondary }]}>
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
    gap: 11,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 18,
    borderWidth: 1.8,
    gap: 14,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: {
    flex: 1,
    gap: 2,
  },
  ageLabel: {
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  ageSub: {
    fontSize: 12.5,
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

export default AgeStep;
