import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Animated, 
  Easing 
} from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS } from '../constants/theme';
import { HelpCircle, ChevronDown, ChevronUp, Volume2 } from 'lucide-react-native';

export interface SegmentObject {
  id: string;
  text: string;        // Text of the chunk, e.g. "As a matter of fact,"
  start: number;       // Start time in seconds
  end: number;         // End time in seconds
  translation: string; // Translation to native language
  ipa?: string;        // IPA pronunciation, e.g. "/æz ə ˈmætər ʌv fækt/"
  definition?: string; // Rich definition or grammatical breakdown
}

export interface ChunkStudioProps {
  chunks: SegmentObject[];
  activePositionMs: number;               // Playback timeline in milliseconds
  onChunkPress: (chunk: SegmentObject) => void; // Trigger seek/playback on audio engine
}

export default function ChunkStudio({
  chunks,
  activePositionMs,
  onChunkPress
}: ChunkStudioProps) {
  const [selectedChunk, setSelectedChunk] = useState<SegmentObject | null>(null);
  
  // Animation values for the accordion panel
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(15)).current;

  // Track the tapped chunk to trigger details transitions
  const handlePress = (chunk: SegmentObject) => {
    onChunkPress(chunk);
    
    if (selectedChunk?.id === chunk.id) {
      // Toggle close if clicking same chunk
      closePanel();
    } else {
      setSelectedChunk(chunk);
      openPanel();
    }
  };

  const openPanel = () => {
    fadeAnim.setValue(0);
    slideAnim.setValue(15);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 250,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 250,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      })
    ]).start();
  };

  const closePanel = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 15,
        duration: 200,
        useNativeDriver: true,
      })
    ]).start(() => {
      setSelectedChunk(null);
    });
  };

  return (
    <View style={styles.container}>
      {/* Interactive Wrapping blocks area */}
      <View style={styles.wrappingBoard}>
        {chunks.map((chunk) => {
          const startMs = chunk.start * 1000;
          const endMs = chunk.end * 1000;
          
          // Determine if this chunk is currently being spoken based on model playhead
          const isAudioActive = activePositionMs >= startMs && activePositionMs <= endMs;
          const isSelected = selectedChunk?.id === chunk.id;

          return (
            <TouchableOpacity
              key={chunk.id}
              style={[
                styles.chunkBlock,
                isAudioActive && styles.chunkAudioActive,
                isSelected && styles.chunkSelected
              ]}
              activeOpacity={0.8}
              onPress={() => handlePress(chunk)}
            >
              <Text 
                style={[
                  styles.chunkText,
                  isAudioActive && styles.chunkTextAudioActive,
                  isSelected && styles.chunkTextSelected
                ]}
              >
                {chunk.text}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Accordion Detail Card Panel */}
      {selectedChunk && (
        <Animated.View 
          style={[
            styles.accordionPanel,
            { 
              opacity: fadeAnim, 
              transform: [{ translateY: slideAnim }] 
            }
          ]}
        >
          <View style={styles.accordionHeader}>
            <Text style={styles.accordionTitle}>Active Segment Details</Text>
            <TouchableOpacity onPress={closePanel} style={styles.closeBtn}>
              <ChevronUp size={20} color={COLORS.onSurfaceVariant} />
            </TouchableOpacity>
          </View>

          {/* Phrasing info */}
          <View style={styles.accordionBody}>
            <Text style={styles.selectedPhraseText}>"{selectedChunk.text}"</Text>
            
            {/* IPA guide (rendered with monospace font) */}
            {selectedChunk.ipa && (
              <View style={styles.detailRow}>
                <Volume2 size={16} color={COLORS.primary} style={{ marginRight: 6 }} />
                <Text style={styles.ipaText}>{selectedChunk.ipa}</Text>
              </View>
            )}

            {/* Translation block */}
            <View style={styles.translationContainer}>
              <Text style={styles.detailLabel}>TRANSLATION</Text>
              <Text style={styles.translationText}>{selectedChunk.translation}</Text>
            </View>

            {/* Dictionary notes definition expansion */}
            {selectedChunk.definition && (
              <View style={styles.definitionContainer}>
                <Text style={styles.detailLabel}>DICTIONARY / NOTES</Text>
                <Text style={styles.definitionText}>{selectedChunk.definition}</Text>
              </View>
            )}
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  wrappingBoard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: SPACING.base,
    padding: SPACING.sm,
    backgroundColor: COLORS.surfaceContainer,
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.outline,
  },
  chunkBlock: {
    backgroundColor: COLORS.surfaceContainerHigh,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.base,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.outline,
  },
  chunkAudioActive: {
    backgroundColor: COLORS.primaryContainer,
    borderColor: COLORS.primary,
  },
  chunkSelected: {
    backgroundColor: COLORS.surfaceContainerHighest,
    borderColor: COLORS.primary,
    borderWidth: 1.5,
  },
  chunkText: {
    fontFamily: TYPOGRAPHY.fontFamilies.bodyBold,
    fontSize: TYPOGRAPHY.sizes.labelMd.fontSize,
    color: COLORS.onSurface,
  },
  chunkTextAudioActive: {
    color: COLORS.onPrimary,
  },
  chunkTextSelected: {
    color: COLORS.primary,
  },
  accordionPanel: {
    marginTop: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.primary + '40',
    overflow: 'hidden',
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.base,
    backgroundColor: COLORS.surfaceContainerHigh,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.outline,
  },
  accordionTitle: {
    fontFamily: TYPOGRAPHY.fontFamilies.headline,
    fontSize: TYPOGRAPHY.sizes.labelSm.fontSize,
    color: COLORS.primary,
    letterSpacing: 0.5,
  },
  closeBtn: {
    padding: 2,
  },
  accordionBody: {
    padding: SPACING.sm,
  },
  selectedPhraseText: {
    fontFamily: TYPOGRAPHY.fontFamilies.headline,
    fontSize: TYPOGRAPHY.sizes.bodyLg.fontSize,
    color: COLORS.onSurface,
    marginBottom: 6,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  ipaText: {
    fontFamily: TYPOGRAPHY.fontFamilies.label,
    fontSize: TYPOGRAPHY.sizes.labelSm.fontSize,
    color: COLORS.onSurfaceVariant,
  },
  translationContainer: {
    backgroundColor: COLORS.surfaceContainerLow,
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.sm,
  },
  detailLabel: {
    fontFamily: TYPOGRAPHY.fontFamilies.label,
    fontSize: 9,
    color: COLORS.primary,
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  translationText: {
    fontFamily: TYPOGRAPHY.fontFamilies.bodyBold,
    fontSize: TYPOGRAPHY.sizes.labelMd.fontSize,
    color: COLORS.onSurface,
  },
  definitionContainer: {
    backgroundColor: COLORS.surfaceContainerLow,
    padding: SPACING.base,
    borderRadius: BORDER_RADIUS.lg,
  },
  definitionText: {
    fontFamily: TYPOGRAPHY.fontFamilies.body,
    fontSize: TYPOGRAPHY.sizes.labelMd.fontSize,
    color: COLORS.onSurfaceVariant,
    lineHeight: 20,
  },
});
