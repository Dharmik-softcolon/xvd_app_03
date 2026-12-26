import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Stop, Rect } from 'react-native-svg';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../../theme/useTheme';
import { spacing } from '../../../theme';

interface StepHeaderProps {
  badge: string;
  icon: string;
  title: string;
  subtitle: string;
  accentStart?: string;
  accentEnd?: string;
}

const StepHeader = ({
  badge,
  icon,
  title,
  subtitle,
  accentStart = '#06B6D4',
  accentEnd = '#8B5CF6',
}: StepHeaderProps) => {
  const { colors: theme, isDarkMode } = useTheme();
  const gradId = `hdrGrad-${icon}`;

  return (
    <Animated.View entering={FadeInDown.duration(380)} style={styles.wrapper}>
      <View style={styles.topRow}>
        <View style={styles.iconBox}>
          <Svg width={44} height={44} style={StyleSheet.absoluteFill}>
            <Defs>
              <LinearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor={accentStart} />
                <Stop offset="55%" stopColor="#2563EB" />
                <Stop offset="100%" stopColor={accentEnd} />
              </LinearGradient>
            </Defs>
            <Rect width={44} height={44} rx={14} ry={14} fill={`url(#${gradId})`} />
          </Svg>
          <Icon name={icon} size={22} color="#FFFFFF" />
        </View>

        <View
          style={[
            styles.badgePill,
            {
              backgroundColor: isDarkMode
                ? 'rgba(56, 189, 248, 0.12)'
                : 'rgba(37, 99, 235, 0.08)',
              borderColor: isDarkMode
                ? 'rgba(56, 189, 248, 0.28)'
                : 'rgba(37, 99, 235, 0.2)',
            },
          ]}>
          <View style={[styles.badgeDot, { backgroundColor: accentStart }]} />
          <Text
            style={[
              styles.badgeText,
              { color: isDarkMode ? '#7DD3FC' : '#1D4ED8' },
            ]}>
            {badge}
          </Text>
        </View>
      </View>

      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
        {subtitle}
      </Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
  },
});

export default StepHeader;
