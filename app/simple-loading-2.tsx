import { SimpleLoadingHeader2 } from '@/components/SimpleLoadingHeader2';
import { ThemedView } from '@/components/ThemedView';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

export default function SimpleLoading2Demo() {
  const [shouldAnimate, setShouldAnimate] = useState(true);
  const [animationKey, setAnimationKey] = useState(0);

  const handleAnimationComplete = () => {
    console.log('Simple loading 2 animation sequence completed!');
  };

  const triggerAnimation = () => {
    setShouldAnimate(false);
    // Use a small delay to ensure the component resets
    setTimeout(() => {
      setAnimationKey(prev => prev + 1);
      setShouldAnimate(true);
    }, 50);
  };

  return (
    <ThemedView style={styles.container}>
      {/* Refresh Button - Upper Right */}
      <TouchableOpacity style={styles.refreshButton} onPress={triggerAnimation}>
        <Ionicons name="refresh" size={24} color="#fff" />
      </TouchableOpacity>
      
      <ThemedView style={styles.headerSection}>
        <SimpleLoadingHeader2 
          key={animationKey}
          onAnimationComplete={handleAnimationComplete} 
          shouldAnimate={shouldAnimate} 
        />
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  headerSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  refreshButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 10,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
