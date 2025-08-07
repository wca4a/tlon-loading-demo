import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import 'react-native-reanimated';

import { WatercoolerHeader } from '@/components/WatercoolerHeader';

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });
  const [isAnimating, setIsAnimating] = useState(false);
  const [headerKey, setHeaderKey] = useState(0);

  if (!loaded) {
    return null;
  }

  const handleReplay = () => {
    setIsAnimating(true);
    setHeaderKey(prev => prev + 1); // Force re-mount to restart animation
  };

  const handleAnimationComplete = () => {
    setIsAnimating(false);
  };

  return (
    <View style={styles.container}>
      <WatercoolerHeader 
        key={headerKey}
        onAnimationComplete={handleAnimationComplete} 
      />
      
      {/* Controls positioned absolutely to screen */}
      <View style={styles.controls}>
        <TouchableOpacity 
          style={[styles.controlButton, isAnimating && styles.controlButtonDisabled]}
          onPress={() => !isAnimating && handleReplay()}
          disabled={isAnimating}
        >
          <Text style={[styles.controlButtonText, isAnimating && styles.controlButtonTextDisabled]}>
            {isAnimating ? '●●●' : '↻ Replay'}
          </Text>
        </TouchableOpacity>
      </View>
      
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controls: {
    position: 'absolute',
    bottom: 40,
    right: 20,
  },
  controlButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: '#333',
    backgroundColor: 'rgba(255,255,255,0.05)',
    opacity: 0.5,
  },
  controlButtonDisabled: {
    borderColor: '#222',
    backgroundColor: 'rgba(255,255,255,0.02)',
  },
  controlButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#888',
    letterSpacing: 0.5,
  },
  controlButtonTextDisabled: {
    color: '#444',
  },
});
