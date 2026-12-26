import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  Platform,
  Image,
} from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Stop, Rect } from 'react-native-svg';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from '../../../theme/useTheme';
import { spacing } from '../../../theme';
import StepHeader from '../components/StepHeader';

interface Props {
  profileName: string;
  onChangeName: (name: string) => void;
}

const ProfileNameStep = ({ profileName, onChangeName }: Props) => {
  const { colors: theme, isDarkMode } = useTheme();
  const displayName = profileName.trim() || 'Guest User';
  const initials = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase() || '')
    .join('');

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}>
      <StepHeader
        badge="IDENTITY"
        icon="badge-account-outline"
        title="Name your Profile"
        subtitle="Create a personal identity for your vault and download history."
        accentStart="#06B6D4"
        accentEnd="#9333EA"
      />

      {/* Live Realistic Profile Pass Preview */}
      <Animated.View entering={FadeInUp.delay(60).duration(360)} style={styles.passCard}>
        <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="passGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#0F172A" />
              <Stop offset="52%" stopColor="#1E3A8A" />
              <Stop offset="100%" stopColor="#581C87" />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" rx={22} ry={22} fill="url(#passGrad)" />
        </Svg>

        <View style={styles.passTopRow}>
          <View style={styles.passBrandRow}>
            <Image
              source={require('../../../assets/images/logo.png')}
              style={styles.passLogo}
              resizeMode="cover"
            />
            <View>
              <Text style={styles.passBrandTitle}>Fast video downloader</Text>
              <Text style={styles.passBrandSub}>LOCAL VAULT MEMBER</Text>
            </View>
          </View>

          <View style={styles.readyChip}>
            <View style={styles.readyDot} />
            <Text style={styles.readyText}>ACTIVE</Text>
          </View>
        </View>

        <View style={styles.passBottomRow}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{initials || 'G'}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.passLabel}>PROFILE NAME</Text>
            <Text style={styles.passName} numberOfLines={1}>
              {displayName}
            </Text>
          </View>
          <Icon name="check-decagram" size={22} color="#38BDF8" />
        </View>
      </Animated.View>

      {/* Glass Input Box */}
      <Animated.View entering={FadeInUp.delay(120).duration(360)}>
        <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>
          YOUR DISPLAY NAME
        </Text>
        <View
          style={[
            styles.inputContainer,
            {
              backgroundColor: isDarkMode ? '#111827' : '#FFFFFF',
              borderColor:
                profileName.trim().length > 0
                  ? '#38BDF8'
                  : isDarkMode
                  ? '#1F2937'
                  : '#CBD5E1',
            },
          ]}>
          <Icon
            name="account-edit-outline"
            size={20}
            color={profileName.trim().length > 0 ? '#38BDF8' : theme.textSecondary}
          />
          <TextInput
            style={[styles.input, { color: theme.text }]}
            value={profileName}
            onChangeText={onChangeName}
            placeholder="e.g. Alex Carter"
            placeholderTextColor={theme.textSecondary}
            autoCorrect={false}
            autoCapitalize="words"
            maxLength={24}
            selectionColor="#38BDF8"
          />
          <Text style={[styles.charCount, { color: theme.textSecondary }]}>
            {profileName.length}/24
          </Text>
        </View>
      </Animated.View>

      {/* Feature Highlights */}
      <Animated.View entering={FadeInUp.delay(180).duration(360)} style={styles.featuresRow}>
        {[
          { icon: 'lock-outline', label: 'Stored Locally', color: '#10B981' },
          { icon: 'pencil-outline', label: 'Edit Anytime', color: '#38BDF8' },
          { icon: 'lightning-bolt-outline', label: 'Fast Setup', color: '#A855F7' },
        ].map(feat => (
          <View
            key={feat.label}
            style={[
              styles.featurePill,
              {
                backgroundColor: isDarkMode ? '#111827' : '#FFFFFF',
                borderColor: isDarkMode ? '#1F2937' : '#E2E8F0',
              },
            ]}>
            <Icon name={feat.icon} size={16} color={feat.color} />
            <Text style={[styles.featureText, { color: theme.text }]}>
              {feat.label}
            </Text>
          </View>
        ))}
      </Animated.View>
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
  passCard: {
    borderRadius: 22,
    padding: 18,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(125, 211, 252, 0.25)',
    ...Platform.select({
      android: { elevation: 10 },
      ios: {
        shadowColor: '#2563EB',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.35,
        shadowRadius: 16,
      },
    }),
  },
  passTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  passBrandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  passLogo: {
    width: 34,
    height: 34,
    borderRadius: 10,
  },
  passBrandTitle: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  passBrandSub: {
    color: 'rgba(191, 219, 254, 0.78)',
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 0.9,
  },
  readyChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(16, 185, 129, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.45)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  readyDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#34D399',
  },
  readyText: {
    color: '#6EE7B7',
    fontSize: 9.5,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  passBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: 'rgba(56, 189, 248, 0.25)',
    borderWidth: 1.5,
    borderColor: 'rgba(125, 211, 252, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  passLabel: {
    color: 'rgba(191, 219, 254, 0.7)',
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 2,
  },
  passName: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 8,
    marginLeft: 2,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1.8,
    paddingHorizontal: 14,
    height: 54,
    gap: 10,
    marginBottom: spacing.lg,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    paddingVertical: 0,
  },
  charCount: {
    fontSize: 11.5,
    fontWeight: '600',
  },
  featuresRow: {
    flexDirection: 'row',
    gap: 8,
  },
  featurePill: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  featureText: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },
});

export default ProfileNameStep;
