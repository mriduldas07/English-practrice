import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { 
  ArrowLeft, 
  HelpCircle, 
  Play, 
  Pause,
  RotateCcw
} from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../src/constants/theme';
import { useAudioEngine } from '../src/hooks/useAudioEngine';
import { CHUNKING_LESSONS } from '../src/constants/mockLessons';
import ChunkStudio, { SegmentObject } from '../src/components/ChunkStudio';

export default function ChunkingScreen() {
  const router = useRouter();
  const lesson = CHUNKING_LESSONS[0]; // Load the polite conversation lesson
  
  const {
    isPlayingModel,
    modelPosition,
    playModel,
    playModelSegment,
    pauseModel,
    seekModel
  } = useAudioEngine(lesson.audioUrl);

  const [completedChunks, setCompletedChunks] = useState<string[]>([]);

  // When a chunk is clicked, play that specific chunk segment
  const handleChunkPress = (chunk: SegmentObject) => {
    // start and end are in seconds, hook expects milliseconds
    playModelSegment(chunk.start * 1000, chunk.end * 1000);
    
    // Add to completed chunks if not already studied
    if (!completedChunks.includes(chunk.id)) {
      setCompletedChunks(prev => [...prev, chunk.id]);
    }
  };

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
        <Text style={styles.headerTitle}>Chunking Mastery</Text>
        <TouchableOpacity style={styles.helpButton} activeOpacity={0.7}>
          <HelpCircle size={22} color={COLORS.onSurfaceVariant} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Instruction Section */}
        <View style={styles.instructionContainer}>
          <Text style={styles.instructionText}>Listen and tap the chunks</Text>
        </View>

        {/* Chunk Studio Interactive Wrapping Board */}
        <View style={styles.interactiveArea}>
          <View style={styles.pulseIndicator} />
          <ChunkStudio
            chunks={lesson.chunks}
            activePositionMs={modelPosition}
            onChunkPress={handleChunkPress}
          />
        </View>

        {/* Full Sentence Playback Controller */}
        <View style={styles.fullSentenceCard}>
          <Text style={styles.fullSentenceLabel}>Full Target Sentence</Text>
          <Text style={styles.sentenceText}>"{lesson.sentence}"</Text>
          
          <View style={styles.playbackDivider} />
          
          <View style={styles.playbackControls}>
            <TouchableOpacity 
              style={styles.rewindBtn}
              activeOpacity={0.75}
              onPress={() => seekModel(0)}
            >
              <RotateCcw size={20} color={COLORS.primary} />
            </TouchableOpacity>

            {isPlayingModel ? (
              <TouchableOpacity 
                style={styles.playSentenceBtn} 
                activeOpacity={0.8}
                onPress={pauseModel}
              >
                <Pause size={22} color={COLORS.onPrimary} fill={COLORS.onPrimary} />
                <Text style={styles.playSentenceText}>Pause Playback</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity 
                style={styles.playSentenceBtn} 
                activeOpacity={0.8}
                onPress={playModel}
              >
                <Play size={22} color={COLORS.onPrimary} fill={COLORS.onPrimary} style={{ marginLeft: 2 }} />
                <Text style={styles.playSentenceText}>Listen to Full Sentence</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Learning Description */}
        <View style={styles.learningGuideCard}>
          <Text style={styles.guideTitle}>How chunking works</Text>
          <Text style={styles.guideText}>
            By breaking complex sentences into phonetically distinct "chunks", you train your brain to recognize patterns and link words seamlessly. Tap each block to study its phonetics and vocabulary cards.
          </Text>
        </View>

        {/* Complete Lesson Button (Only when all chunks are studied) */}
        {completedChunks.length === lesson.chunks.length && (
          <TouchableOpacity 
            style={[styles.completeBtn, SHADOWS.tactileSecondary]}
            activeOpacity={0.8}
            onPress={() => router.push('/?chunkingCompleted=true')}
          >
            <Text style={styles.completeBtnText}>Complete Chunking Lesson</Text>
          </TouchableOpacity>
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
    justifyContent: 'space-between',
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
  helpButton: {
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.surfaceContainer,
  },
  headerTitle: {
    fontFamily: TYPOGRAPHY.fontFamilies.headline,
    fontSize: TYPOGRAPHY.sizes.bodyXl.fontSize,
    color: COLORS.onSurface,
  },
  scrollContent: {
    paddingHorizontal: SPACING.marginMobile,
    paddingTop: SPACING.sm,
    paddingBottom: 40,
    gap: SPACING.md,
  },
  instructionContainer: {
    alignItems: 'center',
    marginVertical: SPACING.xs,
  },
  instructionText: {
    fontFamily: TYPOGRAPHY.fontFamilies.bodyBold,
    fontSize: TYPOGRAPHY.sizes.bodyLg.fontSize,
    color: COLORS.onSurfaceVariant,
  },
  interactiveArea: {
    width: '100%',
    position: 'relative',
  },
  pulseIndicator: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary + '10',
    pointerEvents: 'none',
  },
  fullSentenceCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.outline,
    alignItems: 'center',
  },
  fullSentenceLabel: {
    fontFamily: TYPOGRAPHY.fontFamilies.label,
    fontSize: 9,
    color: COLORS.primary,
    letterSpacing: 1.2,
    marginBottom: SPACING.base,
    textTransform: 'uppercase',
  },
  sentenceText: {
    fontFamily: TYPOGRAPHY.fontFamilies.headline,
    fontSize: TYPOGRAPHY.sizes.bodyXl.fontSize,
    color: COLORS.onSurface,
    textAlign: 'center',
    lineHeight: 32,
  },
  playbackDivider: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.outline,
    marginVertical: SPACING.md,
  },
  playbackControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  rewindBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surfaceContainer,
    borderWidth: 1,
    borderColor: COLORS.outline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playSentenceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.primaryContainer,
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    borderRadius: BORDER_RADIUS.xl,
  },
  playSentenceText: {
    fontFamily: TYPOGRAPHY.fontFamilies.bodyBold,
    fontSize: TYPOGRAPHY.sizes.labelSm.fontSize,
    color: COLORS.onPrimary,
  },
  learningGuideCard: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.outline,
  },
  guideTitle: {
    fontFamily: TYPOGRAPHY.fontFamilies.headline,
    fontSize: TYPOGRAPHY.sizes.labelMd.fontSize,
    color: COLORS.onSurface,
    marginBottom: 6,
  },
  guideText: {
    fontFamily: TYPOGRAPHY.fontFamilies.body,
    fontSize: TYPOGRAPHY.sizes.labelMd.fontSize,
    color: COLORS.onSurfaceVariant,
    lineHeight: 22,
  },
  completeBtn: {
    backgroundColor: COLORS.secondaryContainer,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.xs,
  },
  completeBtnText: {
    fontFamily: TYPOGRAPHY.fontFamilies.bodyBold,
    fontSize: TYPOGRAPHY.sizes.labelMd.fontSize,
    color: COLORS.onSecondary,
  },
});
