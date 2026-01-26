import { useThemeColor } from '@/hooks/useThemeColor';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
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

interface SimpleLoadingHeader2Props {
  onAnimationComplete?: () => void;
  shouldAnimate?: boolean;
}

export function SimpleLoadingHeader2({ onAnimationComplete, shouldAnimate = false }: SimpleLoadingHeader2Props) {
  const textColor = useThemeColor({}, 'text');
  const backgroundColor = useThemeColor({}, 'background');
  const [isLoading, setIsLoading] = useState(false);
  
  // Animation values
  const pulseOpacity = useSharedValue(0);
  const pulseWidth = useSharedValue(0);
  const spinnerRotation = useSharedValue(0);
  const spinnerOpacity = useSharedValue(0);
  const spinnerTranslateX = useSharedValue(-30);
  const textTranslateX = useSharedValue(0);
  const staticLineOpacity = useSharedValue(shouldAnimate ? 0 : 1);

  const startSpinnerAnimation = () => {
    // Animate text to make room for spinner
    textTranslateX.value = withTiming(10, {
      duration: 400,
      easing: Easing.out(Easing.cubic),
    });
    
    // Animate spinner sliding out from behind text
    spinnerOpacity.value = withTiming(1, { 
      duration: 400,
      easing: Easing.out(Easing.cubic),
    });
    spinnerTranslateX.value = withTiming(-10, {
      duration: 400,
      easing: Easing.out(Easing.cubic),
    });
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
    // Reset text position
    textTranslateX.value = withTiming(0, {
      duration: 300,
      easing: Easing.in(Easing.cubic),
    });
    
    // Hide spinner by sliding back behind text
    spinnerOpacity.value = withTiming(0, { 
      duration: 300,
      easing: Easing.in(Easing.cubic),
    });
    spinnerTranslateX.value = withTiming(-30, {
      duration: 300,
      easing: Easing.in(Easing.cubic),
    });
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

  const animatedPulseStyle = useAnimatedStyle(() => {
    return {
      opacity: pulseOpacity.value,
      width: pulseWidth.value,
    };
  });

  const animatedSpinnerStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: spinnerTranslateX.value },
        { rotate: `${spinnerRotation.value}deg` }
      ],
      opacity: spinnerOpacity.value,
    };
  });

  const animatedTextStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: textTranslateX.value }],
    };
  });

  const animatedStaticLineStyle = useAnimatedStyle(() => {
    return {
      opacity: staticLineOpacity.value,
    };
  });

  const runFullSequence = () => {
    // Reset all values
    pulseOpacity.value = 0;
    pulseWidth.value = 0;
    staticLineOpacity.value = 0; // Hide static line during animation
    spinnerOpacity.value = 0;
    spinnerTranslateX.value = -30;
    textTranslateX.value = 0;
    setIsLoading(false);
    stopSpinnerAnimation();
    
    // Step 1: Start loading state
    setTimeout(() => {
      setIsLoading(true);
      startSpinnerAnimation();
    }, 500);
      
    // Step 2: Run pulse animation 2 times
    let pulseCount = 0;
    const runPulse = () => {
      if (pulseCount < 2) {
        startPulseAnimation();
        pulseCount++;
        // Wait for pulse to complete (~1.4s) plus small pause
        setTimeout(runPulse, 1600);
      } else {
        // Step 3: Reset after all pulses
        setTimeout(() => {
          pulseOpacity.value = withTiming(0, { duration: 300 });
          setIsLoading(false);
          stopSpinnerAnimation();
          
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
    
    // Start pulse cycles after loading state begins
    setTimeout(runPulse, 800);
  };

  useEffect(() => {
    if (shouldAnimate) {
      runFullSequence();
    } else {
      // Ensure static line is visible when not animating
      staticLineOpacity.value = 1;
    }
  }, [shouldAnimate]);

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        {/* Main Title with Spinner */}
        <View style={styles.titleContainer}>
          <View style={styles.titleRow}>
            <Animated.View style={[styles.spinner, animatedSpinnerStyle]} />
            <Animated.View style={animatedTextStyle}>
              <ThemedText style={[styles.titleText, { color: '#fff' }]}>
                {isLoading ? 'Syncing...' : 'Home'}
              </ThemedText>
            </Animated.View>
          </View>
        </View>
        
        {/* Pulse Line Container */}
        <View style={styles.pulseContainer}>
          {/* Static Gray Line (resting state) */}
          <Animated.View style={[styles.staticLine, animatedStaticLineStyle]} />
          {/* Animated Gradient Line */}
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
  },
  headerContainer: {
    position: 'relative',
    width: screenWidth * 0.9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 28,
  },
  titleContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    top: -8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  titleText: {
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  spinner: {
    position: 'absolute',
    left: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#fff',
    borderTopColor: 'transparent',
  },
  pulseContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -screenWidth * 0.5 }, { translateY: 26 }],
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
