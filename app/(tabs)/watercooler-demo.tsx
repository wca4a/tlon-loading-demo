import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { WatercoolerHeader } from '@/components/WatercoolerHeader';
import React from 'react';
import { StyleSheet } from 'react-native';

export default function WatercoolerDemo() {
  const handleAnimationComplete = () => {
    console.log('Watercooler animation sequence completed!');
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.headerSection}>
        <WatercoolerHeader onAnimationComplete={handleAnimationComplete} />
      </ThemedView>
      
      <ThemedView style={styles.infoSection}>
        <ThemedText style={styles.infoText}>
          The animation cycles through 5 iterations:
        </ThemedText>
        <ThemedText style={styles.bulletPoint}>
          • Resting state: "Watercooler" centered
        </ThemedText>
        <ThemedText style={styles.bulletPoint}>
          • Animation: Text slides left to reveal loading message
        </ThemedText>
        <ThemedText style={styles.bulletPoint}>
          • Pulse: White gradient line animates from center
        </ThemedText>
        <ThemedText style={styles.bulletPoint}>
          • Reset: Returns to resting state
        </ThemedText>
        <ThemedText style={styles.cycleText}>
          Each cycle takes ~3.3 seconds (including pause)
        </ThemedText>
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
    marginTop: 100,
    backgroundColor: '#000',
  },
  infoSection: {
    padding: 20,
    marginTop: 50,
  },
  infoText: {
    fontSize: 16,
    marginBottom: 15,
    color: '#fff',
  },
  bulletPoint: {
    fontSize: 14,
    marginBottom: 8,
    color: '#ccc',
    lineHeight: 20,
  },
  cycleText: {
    fontSize: 14,
    marginTop: 15,
    fontStyle: 'italic',
    color: '#888',
  },
});
