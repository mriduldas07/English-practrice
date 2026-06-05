import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../src/constants/theme';
import { 
  Flame, 
  Bell, 
  Play, 
  Briefcase, 
  MessageSquare, 
  Plane, 
  BookOpen, 
  Home, 
  GraduationCap, 
  History, 
  User 
} from 'lucide-react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function DashboardScreen() {
  const router = useRouter();
  const { completed, chunkingCompleted } = useLocalSearchParams();

  const hasShadowingCompleted = completed === 'true';
  const hasChunkingCompleted = chunkingCompleted === 'true';

  const streakCount = hasShadowingCompleted || hasChunkingCompleted ? '8' : '7';
  const shadowingProgress = hasShadowingCompleted ? '100%' : '65%';

  return (
    <SafeAreaView style={styles.container}>
      {/* Top App Bar */}
      <View style={styles.header}>
        <View style={styles.streakBadge}>
          <Flame size={20} color={COLORS.primary} fill={COLORS.primary} />
          <Text style={styles.streakText}>Daily Streak</Text>
          <View style={styles.streakCountBadge}>
            <Text style={styles.streakCountText}>{streakCount}</Text>
          </View>
        </View>
        
        <TouchableOpacity style={styles.notificationButton} activeOpacity={0.7}>
          <Bell size={22} color={COLORS.onSurfaceVariant} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Success Completion Banners */}
        {hasShadowingCompleted && (
          <View style={styles.successBanner}>
            <Flame size={20} color={COLORS.onSecondaryContainer} fill={COLORS.onSecondaryContainer} style={{ marginRight: 8 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.successBannerTitle}>Daily Streak Extended! 🔥</Text>
              <Text style={styles.successBannerDesc}>You mastered "Business Meeting Shadowing" and reached 8 days!</Text>
            </View>
          </View>
        )}

        {hasChunkingCompleted && (
          <View style={styles.successBanner}>
            <Flame size={20} color={COLORS.onSecondaryContainer} fill={COLORS.onSecondaryContainer} style={{ marginRight: 8 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.successBannerTitle}>Lesson Completed! 🎓</Text>
              <Text style={styles.successBannerDesc}>You studied all chunks for "Polite Conversation Phrase". Keep it up!</Text>
            </View>
          </View>
        )}

        {/* Hero Section: Continue Learning */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Continue Learning</Text>
        </View>

        <View style={styles.heroCard}>
          <View style={styles.heroTextContainer}>
            <View style={styles.lessonTag}>
              <Text style={styles.lessonTagText}>LESSON</Text>
            </View>
            <Text style={styles.heroLessonTitle}>Shadowing: Business Meeting</Text>
            <Text style={styles.heroLessonDesc}>
              Master key phrases for negotiations and team updates.
            </Text>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
              <View style={styles.progressLabelRow}>
                <Text style={styles.progressLabel}>Progress</Text>
                <Text style={styles.progressPercent}>{shadowingProgress}</Text>
              </View>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: shadowingProgress }]} />
              </View>
            </View>
          </View>

          <TouchableOpacity 
            style={[styles.startBtn, SHADOWS.tactilePrimary]} 
            activeOpacity={0.8}
            onPress={() => router.push('/shadowing')}
          >
            <Text style={styles.startBtnText}>{hasShadowingCompleted ? "Practice Again" : "Start"}</Text>
            <Play size={16} color={COLORS.onPrimary} fill={COLORS.onPrimary} />
          </TouchableOpacity>
        </View>

        {/* Explore Categories */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Explore Categories</Text>
        </View>

        <View style={styles.categoriesGrid}>
          {/* Category Item 1 */}
          <TouchableOpacity 
            style={styles.categoryCard} 
            activeOpacity={0.75}
            onPress={() => router.push('/shadowing')}
          >
            <View style={[styles.iconWrapper, { backgroundColor: COLORS.primary + '20' }]}>
              <Briefcase size={24} color={COLORS.primary} />
            </View>
            <Text style={styles.categoryLabel}>Business English</Text>
          </TouchableOpacity>

          {/* Category Item 2 */}
          <TouchableOpacity 
            style={styles.categoryCard} 
            activeOpacity={0.75}
            onPress={() => router.push('/chunking')}
          >
            <View style={[styles.iconWrapper, { backgroundColor: COLORS.primary + '20' }]}>
              <MessageSquare size={24} color={COLORS.primary} />
            </View>
            <Text style={styles.categoryLabel}>Casual Conversation</Text>
          </TouchableOpacity>

          {/* Category Item 3 */}
          <TouchableOpacity 
            style={styles.categoryCard} 
            activeOpacity={0.75}
          >
            <View style={[styles.iconWrapper, { backgroundColor: COLORS.secondary + '20' }]}>
              <Plane size={24} color={COLORS.secondary} />
            </View>
            <Text style={styles.categoryLabel}>Travel Essentials</Text>
          </TouchableOpacity>

          {/* Category Item 4 */}
          <TouchableOpacity 
            style={styles.categoryCard} 
            activeOpacity={0.75}
          >
            <View style={[styles.iconWrapper, { backgroundColor: COLORS.tertiary + '20' }]}>
              <BookOpen size={24} color={COLORS.tertiary} />
            </View>
            <Text style={styles.categoryLabel}>Grammar Pro</Text>
          </TouchableOpacity>
        </View>

        {/* Decorative Space */}
        <View style={{ height: SPACING.md }} />
      </ScrollView>

      {/* Bottom Nav Bar */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItemActive} activeOpacity={0.7}>
          <Home size={22} color={COLORS.onPrimary} />
          <Text style={styles.navTextActive}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.navItem} 
          activeOpacity={0.7}
          onPress={() => router.push('/shadowing')}
        >
          <GraduationCap size={22} color={COLORS.onSurfaceVariant} />
          <Text style={styles.navText}>Practice</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} activeOpacity={0.7}>
          <History size={22} color={COLORS.onSurfaceVariant} />
          <Text style={styles.navText}>History</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} activeOpacity={0.7}>
          <User size={22} color={COLORS.onSurfaceVariant} />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.marginMobile,
    paddingVertical: SPACING.base,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.outline,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceContainer,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.outline,
  },
  streakText: {
    fontFamily: TYPOGRAPHY.fontFamilies.headline,
    fontSize: TYPOGRAPHY.sizes.labelSm.fontSize,
    color: COLORS.onSurface,
    marginLeft: SPACING.xs,
  },
  streakCountBadge: {
    backgroundColor: COLORS.primaryContainer,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.full,
    marginLeft: 6,
  },
  streakCountText: {
    fontFamily: TYPOGRAPHY.fontFamilies.label,
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.onPrimary,
  },
  notificationButton: {
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.surfaceContainer,
    borderWidth: 1,
    borderColor: COLORS.outline,
  },
  scrollContent: {
    paddingHorizontal: SPACING.marginMobile,
    paddingTop: SPACING.sm,
    paddingBottom: 100, // Space for nav bar
  },
  sectionHeader: {
    marginVertical: SPACING.sm,
  },
  sectionTitle: {
    fontFamily: TYPOGRAPHY.fontFamilies.headline,
    fontSize: TYPOGRAPHY.sizes.bodyXl.fontSize,
    color: COLORS.onSurface,
  },
  heroCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.outline,
    marginBottom: SPACING.sm,
    position: 'relative',
    overflow: 'hidden',
  },
  heroTextContainer: {
    zIndex: 1,
  },
  lessonTag: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.surfaceContainerHigh,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.base,
  },
  lessonTagText: {
    fontFamily: TYPOGRAPHY.fontFamilies.label,
    fontSize: 10,
    color: COLORS.primary,
    letterSpacing: 1,
  },
  heroLessonTitle: {
    fontFamily: TYPOGRAPHY.fontFamilies.headline,
    fontSize: TYPOGRAPHY.sizes.headlineLgMobile.fontSize,
    color: COLORS.onSurface,
    marginBottom: 4,
  },
  heroLessonDesc: {
    fontFamily: TYPOGRAPHY.fontFamilies.body,
    fontSize: TYPOGRAPHY.sizes.labelMd.fontSize,
    color: COLORS.onSurfaceVariant,
    marginBottom: SPACING.sm,
  },
  progressContainer: {
    width: '100%',
    marginVertical: SPACING.xs,
  },
  progressLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  progressLabel: {
    fontFamily: TYPOGRAPHY.fontFamilies.body,
    fontSize: TYPOGRAPHY.sizes.labelSm.fontSize,
    color: COLORS.onSurfaceVariant,
  },
  progressPercent: {
    fontFamily: TYPOGRAPHY.fontFamilies.label,
    fontSize: TYPOGRAPHY.sizes.labelSm.fontSize,
    color: COLORS.primary,
    fontWeight: '700',
  },
  progressTrack: {
    height: 8,
    backgroundColor: COLORS.surfaceContainerHighest,
    borderRadius: BORDER_RADIUS.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primaryContainer,
    borderRadius: BORDER_RADIUS.full,
  },
  startBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    backgroundColor: COLORS.primaryContainer,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.xl,
    marginTop: SPACING.md,
    zIndex: 1,
  },
  startBtnText: {
    fontFamily: TYPOGRAPHY.fontFamilies.bodyBold,
    fontSize: TYPOGRAPHY.sizes.labelMd.fontSize,
    color: COLORS.onPrimary,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  categoryCard: {
    width: '47%',
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.outline,
    aspectRatio: 1,
  },
  iconWrapper: {
    width: 50,
    height: 50,
    borderRadius: BORDER_RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  categoryLabel: {
    fontFamily: TYPOGRAPHY.fontFamilies.bodyBold,
    fontSize: TYPOGRAPHY.sizes.labelMd.fontSize,
    color: COLORS.onSurface,
    textAlign: 'center',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingBottom: 24, // Account for iPhone home indicator
    paddingTop: SPACING.base,
    borderTopWidth: 1,
    borderTopColor: COLORS.outline,
    zIndex: 10,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.8,
  },
  navItemActive: {
    backgroundColor: COLORS.primaryContainer,
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    borderRadius: BORDER_RADIUS.full,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  navTextActive: {
    fontFamily: TYPOGRAPHY.fontFamilies.bodyBold,
    fontSize: TYPOGRAPHY.sizes.labelSm.fontSize,
    color: COLORS.onPrimary,
  },
  navText: {
    fontFamily: TYPOGRAPHY.fontFamilies.body,
    fontSize: TYPOGRAPHY.sizes.labelSm.fontSize,
    color: COLORS.onSurfaceVariant,
    marginTop: 2,
  },
  successBanner: {
    backgroundColor: COLORS.secondaryContainer,
    borderWidth: 1.5,
    borderColor: COLORS.secondary,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  successBannerTitle: {
    fontFamily: TYPOGRAPHY.fontFamilies.headline,
    fontSize: TYPOGRAPHY.sizes.labelSm.fontSize,
    color: COLORS.onSecondaryContainer,
    fontWeight: '700',
  },
  successBannerDesc: {
    fontFamily: TYPOGRAPHY.fontFamilies.body,
    fontSize: TYPOGRAPHY.sizes.labelSm.fontSize,
    color: COLORS.onSecondaryContainer,
    marginTop: 2,
    lineHeight: 16,
  },
});
