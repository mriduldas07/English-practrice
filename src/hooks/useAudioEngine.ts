import { useState, useEffect, useRef } from 'react';
import { 
  useAudioPlayer, 
  useAudioPlayerStatus, 
  useAudioRecorder, 
  useAudioRecorderState, 
  RecordingPresets, 
  requestRecordingPermissionsAsync, 
  getRecordingPermissionsAsync 
} from 'expo-audio';

export interface AudioEngineState {
  isPlayingModel: boolean;
  isPlayingUser: boolean;
  isRecording: boolean;
  modelPosition: number; // in milliseconds
  modelDuration: number; // in milliseconds
  userPosition: number;  // in milliseconds
  userDuration: number;  // in milliseconds
  modelVolume: number;   // 0.0 to 1.0
  userVolume: number;    // 0.0 to 1.0
  userAudioUri: string | null;
  liveMetering: number;  // dB value [-160, 0]
  hasMicPermission: boolean | null;
}

export function useAudioEngine(modelAudioUrl: any) {
  const [userAudioUri, setUserAudioUri] = useState<string | null>(null);
  const [hasMicPermission, setHasMicPermission] = useState<boolean | null>(null);

  // Initialize both players. 
  // We use undefined instead of null to satisfy AudioPlayer type constraints.
  const modelPlayer = useAudioPlayer(modelAudioUrl || undefined);
  const userPlayer = useAudioPlayer(userAudioUri || undefined);

  // Subscribe to playback status updates
  const modelStatus = useAudioPlayerStatus(modelPlayer);
  const userStatus = useAudioPlayerStatus(userPlayer);

  // Setup the recorder with metering enabled
  const recorder = useAudioRecorder({
    ...RecordingPresets.HIGH_QUALITY,
    isMeteringEnabled: true,
  });
  const recorderState = useAudioRecorderState(recorder, 50); // High frequency updates for visualizer

  // Keep track of volume settings locally to return in hook state
  const [modelVolume, setModelVolumeState] = useState(0.8);
  const [userVolume, setUserVolumeState] = useState(0.8);

  // Sync volumes to player instances
  useEffect(() => {
    if (modelPlayer) {
      modelPlayer.volume = modelVolume;
    }
  }, [modelVolume, modelStatus.isLoaded]);

  useEffect(() => {
    if (userPlayer) {
      userPlayer.volume = userVolume;
    }
  }, [userVolume, userStatus.isLoaded]);

  // Handle active boundary (model segment play)
  const activeBoundaryRef = useRef<{ endMs: number } | null>(null);
  const isRecordingRef = useRef(false);

  useEffect(() => {
    if (modelStatus.playing && activeBoundaryRef.current) {
      const positionMs = modelStatus.currentTime * 1000;
      if (positionMs >= activeBoundaryRef.current.endMs) {
        modelPlayer.pause();
        activeBoundaryRef.current = null;
      }
    }
  }, [modelStatus.currentTime, modelStatus.playing]);

  // Sync dynamic source updates
  useEffect(() => {
    if (modelAudioUrl && modelPlayer) {
      modelPlayer.replace(modelAudioUrl);
    }
  }, [modelAudioUrl]);

  useEffect(() => {
    if (userAudioUri && userPlayer) {
      userPlayer.replace(userAudioUri);
    }
  }, [userAudioUri]);

  // Permissions check on mount
  useEffect(() => {
    async function checkPermissions() {
      try {
        const { granted } = await getRecordingPermissionsAsync();
        setHasMicPermission(granted);
      } catch (error) {
        console.warn('Error checking audio permissions:', error);
      }
    }
    checkPermissions();
  }, []);

  // Methods implementation
  const playModel = async () => {
    try {
      activeBoundaryRef.current = null;
      modelPlayer.play();
    } catch (e) {
      console.warn('Play model failed', e);
    }
  };

  const playModelSegment = async (startMs: number, endMs: number) => {
    try {
      modelPlayer.pause();
      modelPlayer.seekTo(startMs / 1000);
      activeBoundaryRef.current = { endMs };
      modelPlayer.play();
    } catch (e) {
      console.warn('Play model segment failed', e);
    }
  };

  const pauseModel = async () => {
    try {
      modelPlayer.pause();
    } catch (e) {
      console.warn('Pause model failed', e);
    }
  };

  const playUser = async () => {
    try {
      userPlayer.play();
    } catch (e) {
      console.warn('Play user failed', e);
    }
  };

  const pauseUser = async () => {
    try {
      userPlayer.pause();
    } catch (e) {
      console.warn('Pause user failed', e);
    }
  };

  // Simultaneous (Dual) Playback
  const playDual = async () => {
    try {
      activeBoundaryRef.current = null;
      modelPlayer.seekTo(0);
      userPlayer.seekTo(0);
      modelPlayer.play();
      userPlayer.play();
    } catch (e) {
      console.warn('Dual play failed', e);
    }
  };

  const pauseDual = async () => {
    try {
      modelPlayer.pause();
      userPlayer.pause();
    } catch (e) {
      console.warn('Dual pause failed', e);
    }
  };

  const changeModelVolume = async (volume: number) => {
    try {
      const clamped = Math.max(0, Math.min(1, volume));
      setModelVolumeState(clamped);
      modelPlayer.volume = clamped;
    } catch (e) {
      console.warn('Change model volume failed', e);
    }
  };

  const changeUserVolume = async (volume: number) => {
    try {
      const clamped = Math.max(0, Math.min(1, volume));
      setUserVolumeState(clamped);
      userPlayer.volume = clamped;
    } catch (e) {
      console.warn('Change user volume failed', e);
    }
  };

  const seekModel = async (positionMs: number) => {
    try {
      modelPlayer.seekTo(positionMs / 1000);
    } catch (e) {
      console.warn('Seek model failed', e);
    }
  };

  const seekUser = async (positionMs: number) => {
    try {
      userPlayer.seekTo(positionMs / 1000);
    } catch (e) {
      console.warn('Seek user failed', e);
    }
  };

  const startRecording = async () => {
    try {
      const permissionResponse = await requestRecordingPermissionsAsync();
      if (!permissionResponse.granted) {
        setHasMicPermission(false);
        alert('Microphone permission is required to record your shadowing practice.');
        return;
      }
      setHasMicPermission(true);

      // Stop any active playing tracks before recording
      modelPlayer.pause();
      userPlayer.pause();

      await recorder.prepareToRecordAsync({
        ...RecordingPresets.HIGH_QUALITY,
        isMeteringEnabled: true,
      });
      await recorder.record();
      isRecordingRef.current = true;
    } catch (error) {
      console.error('Failed to start recording:', error);
    }
  };

  const stopRecording = async () => {
    try {
      if (!isRecordingRef.current) {
        return null;
      }
      await recorder.stop();
      isRecordingRef.current = false;
      const uri = recorder.uri;
      if (uri) {
        setUserAudioUri(uri);
        userPlayer.replace(uri);
      }
      return uri;
    } catch (error) {
      console.error('Failed to stop recording:', error);
      return null;
    }
  };

  return {
    isPlayingModel: modelStatus.playing,
    isPlayingUser: userStatus.playing,
    isRecording: recorderState.isRecording,
    modelPosition: modelStatus.currentTime * 1000,
    modelDuration: modelStatus.duration * 1000,
    userPosition: userStatus.currentTime * 1000,
    userDuration: userStatus.duration * 1000,
    modelVolume,
    userVolume,
    userAudioUri,
    setUserAudioUri,
    liveMetering: recorderState.metering ?? -160,
    hasMicPermission,
    playModel,
    playModelSegment,
    pauseModel,
    playUser,
    pauseUser,
    playDual,
    pauseDual,
    changeModelVolume,
    changeUserVolume,
    seekModel,
    seekUser,
    startRecording,
    stopRecording,
  };
}
