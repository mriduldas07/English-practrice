import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withTiming 
} from 'react-native-reanimated';
import { COLORS } from '../constants/theme';

export interface WaveformVisualProps {
  mode: 'playback' | 'recording';
  position: number;    // current position in ms (for playback)
  duration: number;    // total duration in ms (for playback)
  liveMetering: number;// live dB level from hook (for recording)
}

// A pre-defined height distribution representing the native speaker audio track shape
const STATIC_WAVE_HEIGHTS = [
  25, 40, 15, 30, 45, 60, 35, 20, 50, 70, 
  55, 30, 40, 65, 80, 50, 25, 35, 60, 45, 
  20, 30, 50, 40, 15, 35, 55, 30, 20, 10
];

export default function WaveformVisual({
  mode,
  position,
  duration,
  liveMetering
}: WaveformVisualProps) {
  // Shared value for mic recording amplitude
  const meterVal = useSharedValue(0);

  // Sync mic levels to UI-thread shared value using spring animations
  useEffect(() => {
    if (mode === 'recording') {
      // Map [-160, 0] dB to [0, 1] range
      let normalized = (liveMetering + 160) / 160;
      if (normalized < 0) normalized = 0;
      if (normalized > 1) normalized = 1;
      
      meterVal.value = withSpring(normalized, {
        damping: 12,
        stiffness: 150,
      });
    } else {
      meterVal.value = 0;
    }
  }, [liveMetering, mode]);

  // Unconditional hook declarations to comply with Rules of Hooks
  const style0 = useAnimatedStyle(() => ({ height: 8 + meterVal.value * 65 * (0.4 + 0.6 * Math.sin(1 * 0.6)) }));
  const style1 = useAnimatedStyle(() => ({ height: 8 + meterVal.value * 65 * (0.4 + 0.6 * Math.sin(2 * 0.6)) }));
  const style2 = useAnimatedStyle(() => ({ height: 8 + meterVal.value * 65 * (0.4 + 0.6 * Math.sin(3 * 0.6)) }));
  const style3 = useAnimatedStyle(() => ({ height: 8 + meterVal.value * 65 * (0.4 + 0.6 * Math.sin(4 * 0.6)) }));
  const style4 = useAnimatedStyle(() => ({ height: 8 + meterVal.value * 65 * (0.4 + 0.6 * Math.sin(5 * 0.6)) }));
  const style5 = useAnimatedStyle(() => ({ height: 8 + meterVal.value * 65 * (0.4 + 0.6 * Math.sin(6 * 0.6)) }));
  const style6 = useAnimatedStyle(() => ({ height: 8 + meterVal.value * 65 * (0.4 + 0.6 * Math.sin(7 * 0.6)) }));
  const style7 = useAnimatedStyle(() => ({ height: 8 + meterVal.value * 65 * (0.4 + 0.6 * Math.sin(8 * 0.6)) }));
  const style8 = useAnimatedStyle(() => ({ height: 8 + meterVal.value * 65 * (0.4 + 0.6 * Math.sin(9 * 0.6)) }));

  const animatedStyles = [style0, style1, style2, style3, style4, style5, style6, style7, style8];

  // Render playback mode (progress tracking)
  if (mode === 'playback') {
    const progressPercent = duration > 0 ? position / duration : 0;
    
    return (
      <View style={styles.playbackContainer}>
        {STATIC_WAVE_HEIGHTS.map((height, index) => {
          const barProgress = index / STATIC_WAVE_HEIGHTS.length;
          const isActive = barProgress <= progressPercent;
          
          return (
            <View
              key={index}
              style={[
                styles.staticBar,
                { 
                  height: height * 0.7, 
                  backgroundColor: isActive ? COLORS.primary : COLORS.surfaceContainerHighest 
                }
              ]}
            />
          );
        })}
      </View>
    );
  }

  // Render recording mode (live voice animation)
  return (
    <View style={styles.recordingContainer}>
      {animatedStyles.map((animatedStyle, index) => (
        <Animated.View
          key={index}
          style={[styles.recordingBar, animatedStyle]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  playbackContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    height: 70,
    width: '100%',
  },
  staticBar: {
    width: 6,
    borderRadius: 3,
    minHeight: 6,
  },
  recordingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 90,
    width: '100%',
  },
  recordingBar: {
    width: 8,
    borderRadius: 4,
    backgroundColor: COLORS.secondary,
    minHeight: 8,
  },
});
