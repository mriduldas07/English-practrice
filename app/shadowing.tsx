import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Dimensions 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { 
  ArrowLeft, 
  Volume2, 
  Mic, 
  Play, 
  Pause, 
  RotateCcw, 
  Languages,
  Activity,
  Maximize2,
  Check,
  Award
} from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../src/constants/theme';
import { useAudioEngine } from '../src/hooks/useAudioEngine';
import { SHADOWING_LESSONS } from '../src/constants/mockLessons';
import WaveformVisual from '../src/components/WaveformVisual';

const { width } = Dimensions.get('window');

export default function ShadowingScreen() {
  const router = useRouter();
  const lesson = SHADOWING_LESSONS[0]; // Load mockup Business meeting lesson
  
  const {
    isPlayingModel,
    isPlayingUser,
    isRecording,
    modelPosition,
    modelDuration,
    liveMetering,
    modelVolume,
    userVolume,
    userAudioUri,
    setUserAudioUri,
    playModel,
    playModelSegment,
    pauseModel,
    playDual,
    pauseDual,
    changeModelVolume,
    changeUserVolume,
    seekModel,
    startRecording,
    stopRecording
  } = useAudioEngine(lesson.audioUrl);

  const [showTranslation, setShowTranslation] = useState(false);
  const [selectedLineId, setSelectedLineId] = useState<string | null>('d1'); // Auto-select line 1 on load
  const [completedLines, setCompletedLines] = useState<string[]>([]);
  const [recordingsMap, setRecordingsMap] = useState<Record<string, string>>({});
  const [hasCompared, setHasCompared] = useState(false);

  // Sync loaded user recording when selected line changes
  useEffect(() => {
    const nextRecording = recordingsMap[selectedLineId || ''] || null;
    setUserAudioUri(nextRecording);
    setHasCompared(false);
  }, [selectedLineId]);

  // Formatting utility (ms to mm:ss)
  const formatTime = (ms: number) => {
    const totalSecs = Math.floor(ms / 1000);
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Play line-by-line dialogue on tap
  const handleLinePress = (line: typeof lesson.dialogue[0]) => {
    setSelectedLineId(line.id);
    playModelSegment(line.start * 1000, line.end * 1000);
  };

  // Custom recording stop to capture uri in mapping
  const handleStopRecording = async () => {
    const uri = await stopRecording();
    if (uri && selectedLineId) {
      setRecordingsMap(prev => ({
        ...prev,
        [selectedLineId]: uri
      }));
    }
  };

  // Progress Bar tap handler (seeks model stream)
  const handleProgressTap = (event: any) => {
    const tapX = event.nativeEvent.locationX;
    const progressWidth = width - SPACING.marginMobile * 2 - 80; // adjusted for side margins
    const tapPercent = Math.max(0, Math.min(1, tapX / progressWidth));
    seekModel(tapPercent * modelDuration);
  };

  const handlePlayDual = () => {
    setHasCompared(true);
    playDual();
  };

  const handleMarkMastered = () => {
    if (!selectedLineId) return;
    
    // Add to completed lines
    if (!completedLines.includes(selectedLineId)) {
      setCompletedLines(prev => [...prev, selectedLineId]);
    }
    
    // Auto advance to next line if available
    const currentIndex = lesson.dialogue.findIndex(l => l.id === selectedLineId);
    if (currentIndex !== -1 && currentIndex < lesson.dialogue.length - 1) {
      const nextLine = lesson.dialogue[currentIndex + 1];
      setSelectedLineId(nextLine.id);
    }
  };

  const handleNeedsPractice = () => {
    const updatedRecordings = { ...recordingsMap };
    if (selectedLineId) {
      delete updatedRecordings[selectedLineId];
      setRecordingsMap(updatedRecordings);
      setUserAudioUri(null);
    }
    setHasCompared(false);
  };

  const allLinesCompleted = lesson.dialogue.every(line => completedLines.includes(line.id));
  const currentLineRecorded = !!recordingsMap[selectedLineId || ''];

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          activeOpacity={0.7}
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color={COLORS.onSurface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Shadowing Practice</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Dynamic Graphic Banner Illustration */}
        <View style={styles.illustrationCard}>
          <View style={[styles.glowCircle, { left: 40, top: 20 }]} />
          <View style={[styles.glowCircle, { right: 30, bottom: 10, backgroundColor: COLORS.secondary + '30' }]} />
          <Activity size={40} color={COLORS.primary} style={styles.illustratorIcon} />
          <Text style={styles.illustrationTitle}>Active Pronunciation Mapping</Text>
          <Text style={styles.illustrationDesc}>
            Listen to Speaker A, then press Mic to record your mimicry.
          </Text>
        </View>

        {/* Dialogue Card */}
        <View style={styles.transcriptCard}>
          <View style={styles.cardHeader}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{lesson.category.toUpperCase()}</Text>
            </View>
            <TouchableOpacity 
              style={[styles.translateToggle, showTranslation && styles.translateToggleActive]}
              activeOpacity={0.75}
              onPress={() => setShowTranslation(!showTranslation)}
            >
              <Languages size={18} color={showTranslation ? COLORS.primary : COLORS.onSurfaceVariant} />
              <Text style={[styles.translateToggleText, showTranslation && { color: COLORS.primary }]}>
                Translate
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.dialogueList}>
            {lesson.dialogue.map((line) => {
              const isActive = selectedLineId === line.id;
              const isCompleted = completedLines.includes(line.id);
              
              return (
                <TouchableOpacity
                  key={line.id}
                  style={[
                    styles.dialogueRow,
                    line.speaker === 'B' ? styles.rowB : styles.rowA,
                    isActive && styles.rowActive
                  ]}
                  activeOpacity={0.8}
                  onPress={() => handleLinePress(line)}
                >
                  <View style={[
                    styles.avatar,
                    line.speaker === 'B' ? styles.avatarB : styles.avatarA
                  ]}>
                    <Text style={styles.avatarText}>{line.speaker}</Text>
                  </View>
                  
                  <View style={[
                    styles.bubble,
                    line.speaker === 'B' ? styles.bubbleB : styles.bubbleA,
                    isActive && styles.bubbleActive,
                    isCompleted && styles.bubbleCompleted
                  ]}>
                    <View style={styles.bubbleHeader}>
                      <Text style={[
                        styles.dialogueText,
                        line.speaker === 'B' ? styles.textB : styles.textA
                      ]}>
                        {line.text}
                      </Text>
                      {isCompleted && (
                        <Check size={14} color={COLORS.secondary} style={styles.checkIcon} />
                      )}
                    </View>
                    {showTranslation && (
                      <Text style={styles.translationText}>{line.translation}</Text>
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Step-by-Step Interactive Guide Panel / Celebration Modal */}
        {!allLinesCompleted ? (
          <View style={styles.guideCard}>
            <Text style={styles.guideHeader}>SHADOWING PROGRESS & GUIDE</Text>
            
            <View style={styles.stepsIndicatorContainer}>
              <View style={styles.stepItem}>
                <View style={[styles.stepCircle, selectedLineId && styles.stepCircleActive, currentLineRecorded && styles.stepCircleDone]}>
                  <Text style={styles.stepNumber}>1</Text>
                </View>
                <Text style={styles.stepLabel}>Record</Text>
              </View>
              
              <View style={styles.stepDivider} />
              
              <View style={styles.stepItem}>
                <View style={[styles.stepCircle, currentLineRecorded && styles.stepCircleActive, hasCompared && styles.stepCircleDone]}>
                  <Text style={styles.stepNumber}>2</Text>
                </View>
                <Text style={styles.stepLabel}>Compare</Text>
              </View>
              
              <View style={styles.stepDivider} />
              
              <View style={styles.stepItem}>
                <View style={[styles.stepCircle, hasCompared && styles.stepCircleActive]}>
                  <Text style={styles.stepNumber}>3</Text>
                </View>
                <Text style={styles.stepLabel}>Verify</Text>
              </View>
            </View>

            <Text style={styles.guideContextText}>
              {!currentLineRecorded 
                ? "👉 Listen to the native speaker line, then hold the microphone button below to record yourself shadowing it."
                : !hasCompared
                ? "🎉 Recording captured successfully! Now press 'Compare Dual' to listen to both voices together."
                : "👍 Review your pronunciation. If satisfied, mark it as mastered to advance to the next line!"}
            </Text>

            {hasCompared && (
              <View style={styles.ratingActionsRow}>
                <TouchableOpacity 
                  style={[styles.ratingBtn, styles.practiceMoreBtn]}
                  onPress={handleNeedsPractice}
                >
                  <RotateCcw size={16} color={COLORS.primary} style={{ marginRight: 6 }} />
                  <Text style={styles.practiceMoreBtnText}>Re-record</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[styles.ratingBtn, styles.masteredBtn]}
                  onPress={handleMarkMastered}
                >
                  <Text style={styles.masteredBtnText}>Mark Mastered</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ) : (
          <View style={styles.celebrationCard}>
            <View style={styles.celebrationIconWrapper}>
              <Award size={48} color={COLORS.secondary} />
            </View>
            <Text style={styles.celebrationTitle}>Practice Complete!</Text>
            <Text style={styles.celebrationDesc}>
              Excellent shadowing session! You've successfully practiced and mastered all dialogue lines for this lesson.
            </Text>

            <View style={styles.rewardStatsCard}>
              <Text style={styles.rewardText}>🔥 Daily Streak: 7 → 8 Days</Text>
              <Text style={styles.rewardText}>📈 Lesson Progress: 65% → 100%</Text>
            </View>

            <TouchableOpacity 
              style={[styles.finishBtn, SHADOWS.tactilePrimary]}
              onPress={() => router.push('/?completed=true')}
            >
              <Text style={styles.finishBtnText}>Finish & Claim Daily Streak</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Audio Engine Visualizer */}
        <View style={styles.visualizerCard}>
          <Text style={styles.cardSubtitle}>
            {isRecording ? 'Capturing Voice Amplitude...' : 'Audio Waveform Timeline'}
          </Text>
          <WaveformVisual
            mode={isRecording ? 'recording' : 'playback'}
            position={modelPosition}
            duration={modelDuration}
            liveMetering={liveMetering}
          />
        </View>

        {/* Mixed Mono Sliders / Volume Adjusters */}
        <View style={styles.mixerContainer}>
          <Text style={styles.mixerHeader}>Dual-Track Mono Mixer</Text>
          
          {/* Slider 1: Model Volume */}
          <View style={styles.sliderRow}>
            <Text style={styles.sliderLabel}>Native Speaker ({Math.round(modelVolume * 100)}%)</Text>
            <View style={styles.fakeSliderTrack}>
              <TouchableOpacity 
                style={[styles.fakeSliderFill, { width: `${modelVolume * 100}%` }]} 
                onPress={(e) => {
                  const x = e.nativeEvent.locationX;
                  const total = width - SPACING.marginMobile * 2 - 40;
                  changeModelVolume(x / total);
                }}
              />
            </View>
          </View>

          {/* Slider 2: User Volume */}
          <View style={styles.sliderRow}>
            <Text style={styles.sliderLabel}>My Recording ({Math.round(userVolume * 100)}%)</Text>
            <View style={styles.fakeSliderTrack}>
              <TouchableOpacity 
                style={[styles.fakeSliderFill, { width: `${userVolume * 100}%`, backgroundColor: COLORS.secondary }]} 
                onPress={(e) => {
                  const x = e.nativeEvent.locationX;
                  const total = width - SPACING.marginMobile * 2 - 40;
                  changeUserVolume(x / total);
                }}
              />
            </View>
          </View>
        </View>

        {/* Control Deck */}
        <View style={styles.controlsDeck}>
          {/* Progress Timeline */}
          <View style={styles.timelineRow}>
            <Text style={styles.timeText}>{formatTime(modelPosition)}</Text>
            <TouchableOpacity 
              style={styles.progressTrack}
              activeOpacity={1}
              onPress={handleProgressTap}
            >
              <View 
                style={[
                  styles.progressFill, 
                  { width: `${modelDuration > 0 ? (modelPosition / modelDuration) * 100 : 0}%` }
                ]} 
              />
            </TouchableOpacity>
            <Text style={styles.timeText}>{formatTime(modelDuration)}</Text>
          </View>

          {/* Player controls */}
          <View style={styles.buttonsRow}>
            <TouchableOpacity 
              style={styles.actionBtn} 
              activeOpacity={0.7}
              onPress={() => seekModel(Math.max(0, modelPosition - 5000))}
            >
              <RotateCcw size={22} color={COLORS.primary} />
            </TouchableOpacity>

            {isPlayingModel ? (
              <TouchableOpacity 
                style={styles.playPauseBtn} 
                activeOpacity={0.8}
                onPress={pauseModel}
              >
                <Pause size={28} color={COLORS.onPrimary} fill={COLORS.onPrimary} />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity 
                style={styles.playPauseBtn} 
                activeOpacity={0.8}
                onPress={playModel}
              >
                <Play size={28} color={COLORS.onPrimary} fill={COLORS.onPrimary} style={{ marginLeft: 3 }} />
              </TouchableOpacity>
            )}

            {userAudioUri ? (
              <TouchableOpacity 
                style={[styles.actionBtn, styles.compareBtnActive]} 
                activeOpacity={0.7}
                onPress={handlePlayDual}
              >
                <Text style={styles.compareBtnText}>Compare Dual</Text>
              </TouchableOpacity>
            ) : (
              <View style={[styles.actionBtn, styles.compareBtnDisabled]}>
                <Text style={styles.compareBtnTextDisabled}>Compare</Text>
              </View>
            )}
          </View>
        </View>

        {/* Primary Mic Trigger */}
        {!allLinesCompleted && (
          <View style={styles.micArea}>
            <TouchableOpacity 
              style={[
                styles.micButton,
                isRecording && styles.micButtonRecording
              ]}
              activeOpacity={0.85}
              onPressIn={startRecording}
              onPressOut={handleStopRecording}
            >
              <Mic size={38} color={COLORS.onSecondary} />
            </TouchableOpacity>
            <Text style={styles.micLabel}>
              {isRecording ? 'RELEASE TO SAVE RECORDING' : 'HOLD MIC TO SHADOW'}
            </Text>
          </View>
        )}
      </ScrollView>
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
    alignItems: 'center',
    paddingHorizontal: SPACING.marginMobile,
    paddingVertical: SPACING.base,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.outline,
  },
  backButton: {
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.surfaceContainer,
  },
  headerTitle: {
    flex: 1,
    fontFamily: TYPOGRAPHY.fontFamilies.headline,
    fontSize: TYPOGRAPHY.sizes.bodyXl.fontSize,
    color: COLORS.onSurface,
    textAlign: 'center',
  },
  scrollContent: {
    paddingHorizontal: SPACING.marginMobile,
    paddingTop: SPACING.sm,
    paddingBottom: 40,
  },
  illustrationCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.outline,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    height: 140,
  },
  glowCircle: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary + '20',
    pointerEvents: 'none',
  },
  illustratorIcon: {
    marginBottom: SPACING.base,
  },
  illustrationTitle: {
    fontFamily: TYPOGRAPHY.fontFamilies.headline,
    fontSize: TYPOGRAPHY.sizes.labelMd.fontSize,
    color: COLORS.primary,
  },
  illustrationDesc: {
    fontFamily: TYPOGRAPHY.fontFamilies.body,
    fontSize: TYPOGRAPHY.sizes.labelSm.fontSize,
    color: COLORS.onSurfaceVariant,
    textAlign: 'center',
    marginTop: 4,
  },
  transcriptCard: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.outline,
    marginTop: SPACING.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.outline,
    paddingBottom: SPACING.base,
    marginBottom: SPACING.sm,
  },
  tag: {
    backgroundColor: COLORS.surfaceContainerHigh,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BORDER_RADIUS.lg,
  },
  tagText: {
    fontFamily: TYPOGRAPHY.fontFamilies.label,
    fontSize: 10,
    color: COLORS.primary,
  },
  translateToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.outline,
  },
  translateToggleActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '10',
  },
  translateToggleText: {
    fontFamily: TYPOGRAPHY.fontFamilies.bodyBold,
    fontSize: TYPOGRAPHY.sizes.labelSm.fontSize,
    color: COLORS.onSurfaceVariant,
  },
  dialogueList: {
    gap: SPACING.sm,
  },
  dialogueRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.base,
    width: '100%',
  },
  rowA: {
    justifyContent: 'flex-start',
  },
  rowB: {
    justifyContent: 'flex-end',
    flexDirection: 'row-reverse',
  },
  rowActive: {
    opacity: 1,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarA: {
    backgroundColor: COLORS.primaryContainer,
  },
  avatarB: {
    backgroundColor: COLORS.secondaryContainer,
  },
  avatarText: {
    fontFamily: TYPOGRAPHY.fontFamilies.headline,
    fontSize: 12,
    color: COLORS.onPrimary,
  },
  bubble: {
    maxWidth: '80%',
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.outline,
  },
  bubbleA: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderTopLeftRadius: 0,
  },
  bubbleB: {
    backgroundColor: COLORS.surfaceContainerHigh,
    borderTopRightRadius: 0,
  },
  bubbleActive: {
    borderColor: COLORS.primary,
  },
  dialogueText: {
    fontFamily: TYPOGRAPHY.fontFamilies.body,
    fontSize: TYPOGRAPHY.sizes.labelMd.fontSize,
    lineHeight: 22,
  },
  textA: {
    color: COLORS.onSurface,
  },
  textB: {
    color: COLORS.onSurface,
  },
  translationText: {
    fontFamily: TYPOGRAPHY.fontFamilies.bodyBold,
    fontSize: TYPOGRAPHY.sizes.labelSm.fontSize,
    color: COLORS.primary,
    marginTop: 6,
    borderTopWidth: 0.5,
    borderTopColor: COLORS.outline,
    paddingTop: 4,
  },
  visualizerCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.outline,
    marginTop: SPACING.sm,
  },
  cardSubtitle: {
    fontFamily: TYPOGRAPHY.fontFamilies.label,
    fontSize: 10,
    color: COLORS.onSurfaceVariant,
    textAlign: 'center',
    marginBottom: SPACING.xs,
    textTransform: 'uppercase',
  },
  mixerContainer: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.outline,
    marginTop: SPACING.sm,
  },
  mixerHeader: {
    fontFamily: TYPOGRAPHY.fontFamilies.headline,
    fontSize: TYPOGRAPHY.sizes.labelSm.fontSize,
    color: COLORS.onSurface,
    marginBottom: SPACING.base,
  },
  sliderRow: {
    marginBottom: SPACING.sm,
  },
  sliderLabel: {
    fontFamily: TYPOGRAPHY.fontFamilies.body,
    fontSize: TYPOGRAPHY.sizes.labelSm.fontSize,
    color: COLORS.onSurfaceVariant,
    marginBottom: 4,
  },
  fakeSliderTrack: {
    height: 12,
    backgroundColor: COLORS.surfaceContainerHighest,
    borderRadius: BORDER_RADIUS.full,
    position: 'relative',
    overflow: 'hidden',
  },
  fakeSliderFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
  },
  controlsDeck: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.outline,
    marginTop: SPACING.sm,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.base,
    marginBottom: SPACING.sm,
  },
  timeText: {
    fontFamily: TYPOGRAPHY.fontFamilies.label,
    fontSize: 11,
    color: COLORS.onSurfaceVariant,
  },
  progressTrack: {
    flex: 1,
    height: 6,
    backgroundColor: COLORS.surfaceContainerHighest,
    borderRadius: BORDER_RADIUS.full,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primaryContainer,
    borderRadius: BORDER_RADIUS.full,
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.md,
  },
  actionBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.outline,
  },
  playPauseBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compareBtnActive: {
    width: 100,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.surfaceContainerHighest,
    borderColor: COLORS.primary,
  },
  compareBtnDisabled: {
    width: 100,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.surfaceContainerLow,
    opacity: 0.4,
  },
  compareBtnText: {
    fontFamily: TYPOGRAPHY.fontFamilies.bodyBold,
    fontSize: 12,
    color: COLORS.primary,
  },
  compareBtnTextDisabled: {
    fontFamily: TYPOGRAPHY.fontFamilies.body,
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
  },
  micArea: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: SPACING.md,
  },
  micButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: COLORS.secondary + '20',
  },
  micButtonRecording: {
    backgroundColor: COLORS.error,
    borderColor: COLORS.error + '40',
  },
  micLabel: {
    fontFamily: TYPOGRAPHY.fontFamilies.headline,
    fontSize: 11,
    color: COLORS.secondary,
    marginTop: 10,
    letterSpacing: 1,
  },
  bubbleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    gap: 8,
  },
  bubbleCompleted: {
    borderColor: COLORS.secondary + '40',
    backgroundColor: COLORS.secondary + '05',
  },
  checkIcon: {
    marginLeft: 6,
  },
  guideCard: {
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.outline,
    marginTop: SPACING.sm,
  },
  guideHeader: {
    fontFamily: TYPOGRAPHY.fontFamilies.label,
    fontSize: 9,
    color: COLORS.primary,
    letterSpacing: 1.2,
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  stepsIndicatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginVertical: SPACING.sm,
  },
  stepItem: {
    alignItems: 'center',
    width: 60,
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.surfaceContainerHighest,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.outline,
  },
  stepCircleActive: {
    backgroundColor: COLORS.primaryContainer,
    borderColor: COLORS.primary,
  },
  stepCircleDone: {
    backgroundColor: COLORS.secondaryContainer,
    borderColor: COLORS.secondary,
  },
  stepNumber: {
    fontFamily: TYPOGRAPHY.fontFamilies.headline,
    fontSize: 12,
    color: COLORS.onSurface,
  },
  stepLabel: {
    fontFamily: TYPOGRAPHY.fontFamilies.body,
    fontSize: 9,
    color: COLORS.onSurfaceVariant,
    marginTop: 4,
  },
  stepDivider: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.outline,
    marginHorizontal: 8,
  },
  guideContextText: {
    fontFamily: TYPOGRAPHY.fontFamilies.body,
    fontSize: TYPOGRAPHY.sizes.labelMd.fontSize,
    color: COLORS.onSurface,
    textAlign: 'center',
    lineHeight: 20,
    marginVertical: SPACING.sm,
    paddingHorizontal: SPACING.xs,
  },
  ratingActionsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  ratingBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: BORDER_RADIUS.xl,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  practiceMoreBtn: {
    backgroundColor: COLORS.surfaceContainerHigh,
    borderWidth: 1,
    borderColor: COLORS.outline,
  },
  practiceMoreBtnText: {
    fontFamily: TYPOGRAPHY.fontFamilies.bodyBold,
    fontSize: 12,
    color: COLORS.primary,
  },
  masteredBtn: {
    backgroundColor: COLORS.primaryContainer,
  },
  masteredBtnText: {
    fontFamily: TYPOGRAPHY.fontFamilies.bodyBold,
    fontSize: 12,
    color: COLORS.onPrimary,
  },
  celebrationCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.md,
    borderWidth: 2,
    borderColor: COLORS.secondary,
    alignItems: 'center',
    marginTop: SPACING.sm,
    paddingVertical: SPACING.lg,
  },
  celebrationIconWrapper: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.secondary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  celebrationTitle: {
    fontFamily: TYPOGRAPHY.fontFamilies.headline,
    fontSize: TYPOGRAPHY.sizes.bodyXl.fontSize,
    color: COLORS.onSurface,
    marginBottom: 8,
  },
  celebrationDesc: {
    fontFamily: TYPOGRAPHY.fontFamilies.body,
    fontSize: TYPOGRAPHY.sizes.labelMd.fontSize,
    color: COLORS.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING.sm,
  },
  rewardStatsCard: {
    width: '100%',
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.outline,
    marginBottom: SPACING.md,
    gap: 6,
  },
  rewardText: {
    fontFamily: TYPOGRAPHY.fontFamilies.bodyBold,
    fontSize: 12,
    color: COLORS.primary,
    textAlign: 'center',
  },
  finishBtn: {
    width: '100%',
    backgroundColor: COLORS.secondaryContainer,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  finishBtnText: {
    fontFamily: TYPOGRAPHY.fontFamilies.bodyBold,
    fontSize: TYPOGRAPHY.sizes.labelMd.fontSize,
    color: COLORS.onSecondary,
  },
});
