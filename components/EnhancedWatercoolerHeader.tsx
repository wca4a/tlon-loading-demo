import { useThemeColor } from '@/hooks/useThemeColor';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming
} from 'react-native-reanimated';
import { ThemedText } from './ThemedText';

const { width: screenWidth } = Dimensions.get('window');

interface EnhancedWatercoolerHeaderProps {
  onAnimationComplete?: () => void;
  shouldAnimate?: boolean;
}

export function EnhancedWatercoolerHeader({ onAnimationComplete, shouldAnimate = false }: EnhancedWatercoolerHeaderProps) {
  const textColor = useThemeColor({}, 'text');
  const backgroundColor = useThemeColor({}, 'background');
  const [currentCount, setCurrentCount] = useState(0);
  
  // Animation values
  const titleTranslateY = useSharedValue(0);
  const titleScale = useSharedValue(1);
  const loadingOpacity = useSharedValue(0);
  const loadingTranslateY = useSharedValue(0);
  const pulseOpacity = useSharedValue(0);
  const pulseWidth = useSharedValue(0);
  const animationCycle = useSharedValue(0);
  const spinnerRotation = useSharedValue(0);
  const staticLineOpacity = useSharedValue(shouldAnimate ? 0 : 1);

  const startTextAnimation = () => {
    // Phase 1: Show loading text (Coffee title stays in place)
    loadingOpacity.value = withTiming(1, {
      duration: 600,
      easing: Easing.out(Easing.cubic),
    });
    
    loadingTranslateY.value = withTiming(0, {
      duration: 800,
      easing: Easing.out(Easing.cubic),
    });
    
    // Start counting animation
    startCountingAnimation();
    
    // Start spinner animation
    startSpinnerAnimation();
  };

  const resetTextAnimation = () => {
    // Phase 3: Animate loading text fade out (Coffee title stays in place)
    loadingOpacity.value = withTiming(0, {
      duration: 400,
      easing: Easing.in(Easing.cubic),
    });
    
    loadingTranslateY.value = withTiming(-10, {
      duration: 400,
      easing: Easing.in(Easing.cubic),
    });
  };

  const startCountingAnimation = () => {
    const duration = 1200;
    const targetCount = 231;
    const startTime = Date.now();
    
    const updateCount = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3); // Ease out cubic
      const newCount = Math.floor(easeProgress * targetCount);
      
      setCurrentCount(newCount);
      
      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };
    
    updateCount();
  };

  const startSpinnerAnimation = () => {
    spinnerRotation.value = withRepeat(
      withTiming(360, {
        duration: 1500,
        easing: Easing.linear,
      }),
      -1,
      false
    );
  };

  const stopSpinnerAnimation = () => {
    spinnerRotation.value = 0;
  };

  const startPulseAnimation = () => {
    pulseOpacity.value = withTiming(1, { duration: 200 });
    pulseWidth.value = withSequence(
      withTiming(screenWidth, {
        duration: 800,
        easing: Easing.out(Easing.cubic),
      }),
      withTiming(0, {
        duration: 600,
        easing: Easing.in(Easing.cubic),
      })
    );
  };

  const animatedTitleStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateY: titleTranslateY.value }
      ],
    };
  });

  const animatedLoadingStyle = useAnimatedStyle(() => {
    return {
      opacity: loadingOpacity.value,
      transform: [{ translateY: loadingTranslateY.value }],
    };
  });

  const animatedPulseStyle = useAnimatedStyle(() => {
    return {
      opacity: pulseOpacity.value,
      width: pulseWidth.value,
    };
  });

  const animatedSpinnerStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${spinnerRotation.value}deg` }],
      opacity: loadingOpacity.value,
    };
  });

  const animatedStaticLineStyle = useAnimatedStyle(() => {
    return {
      opacity: staticLineOpacity.value,
    };
  });

  const runFullSequence = () => {
    // Reset all values
    titleTranslateY.value = 0;
    loadingOpacity.value = 0;
    loadingTranslateY.value = 20;
    pulseOpacity.value = 0;
    pulseWidth.value = 0;
    staticLineOpacity.value = 0; // Hide static line during animation
    setCurrentCount(0);
    stopSpinnerAnimation();
    
    // Step 1: Start text animation
    setTimeout(() => {
      startTextAnimation();
    }, 500);
      
      // Step 2: Run pulse animation 5 times
      let pulseCount = 0;
      const runPulse = () => {
        if (pulseCount < 5) {
          startPulseAnimation();
          pulseCount++;
          // Wait for pulse to complete (~1.4s) plus small pause
          setTimeout(runPulse, 1600);
        } else {
          // Step 3: Reset text after all pulses
          setTimeout(() => {
            pulseOpacity.value = withTiming(0, { duration: 300 });
            resetTextAnimation();
            
            // Fade in static gray line smoothly after pulse ends
            setTimeout(() => {
              staticLineOpacity.value = withTiming(1, { duration: 500 });
            }, 300);
            
            // Call completion callback after reset
            setTimeout(() => {
              onAnimationComplete?.();
            }, 1000);
          }, 500);
        }
      };
      
      // Start pulse cycles after text animation completes
      setTimeout(runPulse, 1200);
    };

  useEffect(() => {
    if (shouldAnimate) {
      runFullSequence();
    } else {
      // Ensure static line is visible when not animating
      staticLineOpacity.value = 1;
    }
  }, [shouldAnimate]);

  // Avatar data
  const avatars = [
    { letter: 'A', color: '#4F46E5' },
    { letter: 'C', color: '#F59E0B' },
    { letter: 'E', color: '#EF4444' },
    { letter: 'Σ', color: '#EC4899' },
  ];

  return (
    <View style={styles.container}>
      {/* Top Section - Chat info / Loading */}
      <View style={styles.topSection}>
        {shouldAnimate ? (
          <Animated.View style={[styles.topLoadingContainer, animatedLoadingStyle]}>
            <View style={styles.topLoadingRow}>
              <Animated.View style={[styles.topSpinner, animatedSpinnerStyle]} />
              <Text style={[styles.topLoadingText, { color: '#666' }]}>
                Loading {currentCount} messages...
              </Text>
            </View>
          </Animated.View>
        ) : (
          <Text style={styles.chatInfo}>Chat with 6 members</Text>
        )}
      </View>
      
      {/* Middle Section - Title and Avatars */}
      <View style={styles.middleSection}>
        <View style={styles.titleRow}>
          <Animated.View style={[styles.titleContainer, animatedTitleStyle]}>
            <ThemedText style={[styles.titleText, { color: textColor }]}>
              Coffee
            </ThemedText>
          </Animated.View>
          
          <View style={styles.avatarsContainer}>
            {avatars.map((avatar, index) => (
              <View 
                key={index} 
                style={[
                  styles.avatar, 
                  { 
                    backgroundColor: avatar.color, 
                    zIndex: index + 1,
                    marginLeft: index > 0 ? -12 : 0
                  }
                ]} 
              />
            ))}
            <View style={[styles.moreIndicator, { marginLeft: -12, zIndex: avatars.length + 1 }]}>
              <Text style={styles.moreText}>+2</Text>
            </View>
            <Ionicons name="chevron-down" size={20} color="#666" style={styles.chevron} />
          </View>
        </View>
      </View>
      
      {/* Bottom Section - Pulse Line */}
      <View style={styles.bottomSection}>
        <View style={styles.pulseContainer}>
          <Animated.View style={[styles.staticLine, animatedStaticLineStyle]} />
          <Animated.View style={[styles.pulseGradient, animatedPulseStyle]}>
            <LinearGradient
              colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.2)', 'rgba(255,255,255,1)', 'rgba(255,255,255,0.2)', 'rgba(255,255,255,0)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.gradient}
            />
          </Animated.View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 0,
    paddingBottom: 0,
  },
  topSection: {
    alignItems: 'center',
    marginBottom: 20,
    marginTop: -6,
  },
  chatInfo: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  topLoadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  topLoadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  topLoadingText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  topSpinner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#666',
    borderTopColor: 'transparent',
  },
  middleSection: {
    width: '100%',
    alignItems: 'center',
    paddingBottom: 0,
    marginTop: -16,
    marginBottom: -12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    gap: 6,
  },
  titleContainer: {
    alignItems: 'center',
  },
  titleText: {
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: -0.3,
  },
  avatarsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#000',
    zIndex: 1,
  },

  moreIndicator: {
    backgroundColor: '#333',
    borderRadius: 8,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#000',
    marginLeft: -4,
  },
  moreText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  chevron: {
    marginLeft: 8,
  },

  bottomSection: {
    width: '100%',
    alignItems: 'center',
    marginTop: 16,
  },
  pulseContainer: {
    position: 'relative',
    height: 1,
    width: screenWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseGradient: {
    height: 1,
    borderRadius: 0.5,
  },
  gradient: {
    flex: 1,
    borderRadius: 0.5,
  },
  staticLine: {
    height: 1,
    width: screenWidth,
    backgroundColor: '#333',
  },
});
