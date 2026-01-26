import { Message, mockMessages } from '@/data/messages';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useRef, useState } from 'react';
import {
    Dimensions,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSpring,
    withTiming
} from 'react-native-reanimated';

const { width: screenWidth } = Dimensions.get('window');

export default function CenteredPillDemo() {
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingCount, setLoadingCount] = useState(0);
  const [isAtBottom, setIsAtBottom] = useState(false); // Start false so button shows
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false); // Track if we've loaded messages once
  const flatListRef = useRef<FlatList>(null);

  // Animation values
  const buttonScale = useSharedValue(1);
  const buttonOpacity = useSharedValue(1); // Start visible
  const pillOpacity = useSharedValue(0);
  const pillScale = useSharedValue(0); // Start at 0 for bounce animation
  const spinnerRotation = useSharedValue(0);

  const handleScroll = (event: any) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const threshold = 5; // Very small threshold - almost at actual bottom
    const isNearBottom = contentOffset.y + layoutMeasurement.height >= contentSize.height - threshold;
    
    if (isNearBottom !== isAtBottom) {
      setIsAtBottom(isNearBottom);
      buttonOpacity.value = withTiming(isNearBottom ? 0 : 1, { duration: 200 });
      
      // Auto-load more messages when reaching bottom (only once)
      if (isNearBottom && !isLoading && !hasLoadedOnce) {
        loadMoreMessages();
      }
    }
  };

  const scrollToBottom = () => {
    if (flatListRef.current) {
      // Use scrollToOffset to ensure we scroll to the absolute bottom
      flatListRef.current.scrollToOffset({ 
        offset: Number.MAX_SAFE_INTEGER, 
        animated: true 
      });
    }
  };

  const startLoadingAnimation = () => {
    setIsLoading(true);
    setLoadingCount(0);

    // Phase 1: Hide button and show pill
    buttonOpacity.value = withTiming(0, { duration: 300 });
    
    setTimeout(() => {
      pillOpacity.value = withTiming(1, { duration: 300 });
      
      // Spring bounce animation for scale
      pillScale.value = withSpring(1, {
        damping: 10,
        stiffness: 100,
        mass: 0.8,
      });
      
      // Start spinner
      spinnerRotation.value = withRepeat(
        withTiming(360, { duration: 1000, easing: Easing.linear }),
        -1
      );
      
      // Start counting animation
      let start = 0;
      const end = 8;
      const duration = 1200;
      const startTime = Date.now();
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease out cubic
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (end - start) * easeOut);
        
        setLoadingCount(current);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      
      requestAnimationFrame(animate);
    }, 300);

    // Phase 2: Hide pill after loading completes
    setTimeout(() => {
      pillOpacity.value = withTiming(0, { duration: 300 });
      pillScale.value = withTiming(0, { duration: 300 }); // Scale back to 0
      spinnerRotation.value = 0;
      setIsLoading(false);
      setLoadingCount(0);
    }, 2000);
  };

  const loadMoreMessages = () => {
    if (hasLoadedOnce) return; // Don't load if already loaded once
    
    startLoadingAnimation();
    setHasLoadedOnce(true); // Mark as loaded
    
    // Simulate loading delay
    setTimeout(() => {
      // Generate truly unique IDs with a prefix to avoid conflicts
      const uniqueStart = 10000; // Start way above existing IDs (1-16)
      const newMessages = Array.from({ length: 8 }, (_, i) => {
        const id = uniqueStart + i + Math.floor(Math.random() * 100000);
        const names = ['alex', 'sam', 'jordan', 'casey', 'riley', 'taylor', 'morgan', 'jamie'];
        const avatars = ['A', 'S', 'J', 'C', 'R', 'T', 'M', 'J'];
        const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#84CC16', '#F97316'];
        const contents = [
          'Sounds like a plan!',
          'I agree with that approach.',
          'Let me know if you need any help.',
          'This is looking really promising.',
          'Good point, we should consider that.',
          'I\'ll get that done today.',
          'Thanks for the update!',
          'Looking forward to seeing the results.',
          'That makes sense to me.',
          'Great work everyone!'
        ];
        
        const hour = Math.floor(Math.random() * 12) + 9;
        const minute = Math.floor(Math.random() * 60);
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const nameIndex = Math.floor(Math.random() * names.length);
        
        return {
          id: id.toString(),
          username: names[nameIndex],
          avatar: avatars[nameIndex],
          avatarColor: colors[nameIndex],
          content: contents[Math.floor(Math.random() * contents.length)],
          timestamp: `2024-01-15T${time}:00Z`,
          time
        };
      });
      setMessages(prevMessages => [...prevMessages, ...newMessages]);
      
      // Scroll to the new content after messages are added
      setTimeout(() => {
        scrollToBottom();
      }, 100);
    }, 1500); // 1.5 second delay to show loading animation
  };

  const animatedButtonStyle = useAnimatedStyle(() => ({
    opacity: buttonOpacity.value,
    transform: [{ scale: buttonScale.value }],
  }));

  const animatedPillStyle = useAnimatedStyle(() => ({
    opacity: pillOpacity.value,
    transform: [
      { translateX: -90 }, // Center the pill (half of 180px width)
      { scale: pillScale.value }
    ],
  }));

  const animatedSpinnerStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${spinnerRotation.value}deg` }],
  }));

  const renderMessage = ({ item }: { item: Message }) => (
    <View style={styles.messageContainer}>
      <View style={styles.messageHeader}>
        <View style={[styles.avatar, { backgroundColor: item.avatarColor }]} />
        <View style={styles.messageInfo}>
          <Text style={styles.username}>{item.username}</Text>
          <Text style={styles.timestamp}>{item.time}</Text>
        </View>
      </View>
      <Text style={styles.messageContent}>{item.content}</Text>
    </View>
  );

  const renderFooter = () => null;

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <View style={styles.backButton}>
        <TouchableOpacity 
          style={styles.backButtonInner}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={24} color="#666" />
        </TouchableOpacity>
      </View>

      {/* Refresh Button */}
      <View style={styles.refreshButton}>
        <TouchableOpacity 
          style={styles.refreshButtonInner}
          onPress={() => window.location.reload()}
        >
          <Ionicons name="refresh" size={20} color="#666" />
        </TouchableOpacity>
      </View>

      <View style={styles.header}>
        <Text style={styles.channelName}>general</Text>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item, index) => `message-${item.id}-${index}`}
        style={styles.messagesList}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        ListFooterComponent={renderFooter}
      />

      {/* Scroll Down Button - NOW CENTERED */}
      <Animated.View style={[styles.scrollButton, animatedButtonStyle]}>
        <TouchableOpacity
          style={styles.scrollButtonInner}
          onPress={hasLoadedOnce ? scrollToBottom : loadMoreMessages}
          disabled={isLoading}
        >
          <Ionicons name="chevron-down" size={16} color="#666" />
        </TouchableOpacity>
      </Animated.View>

      {/* Loading Pill - NOW CENTERED */}
      <Animated.View style={[styles.loadingPill, animatedPillStyle]}>
        <View style={styles.pillContent}>
          <Animated.View style={[styles.spinner, animatedSpinnerStyle]} />
          <Text style={styles.pillText}>Loading {loadingCount} messages</Text>
        </View>
      </Animated.View>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
    alignItems: 'center',
  },
  channelName: {
    fontSize: 20,
    fontWeight: '500',
    color: '#fff',
  },
  messagesList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  messagesContent: {
    paddingBottom: 80,
  },
  messageContainer: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#111',
  },
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 12,
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 4,
  },
  messageInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  username: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
  },
  timestamp: {
    fontSize: 13,
    color: '#666',
  },
  messageContent: {
    fontSize: 15,
    color: '#ddd',
    lineHeight: 20,
    marginLeft: 36,
  },
  scrollButton: {
    position: 'absolute',
    bottom: 40,
    right: 20,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#000',
    borderWidth: 1,
    borderColor: '#666',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollButtonInner: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 18,
  },
  loadingPill: {
    position: 'absolute',
    bottom: 50,
    left: '50%',
    width: 180, // Fixed width to prevent line wrapping
    height: 40,
    backgroundColor: '#000',
    borderWidth: 1,
    borderColor: '#666',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pillContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 8,
  },
  spinner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#666',
    borderTopColor: 'transparent',
  },
  pillText: {
    fontSize: 13,
    color: '#fff',
    fontWeight: '500',
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 0,
    zIndex: 100,
  },
  backButtonInner: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  refreshButton: {
    position: 'absolute',
    top: 60,
    right: 0,
    zIndex: 100,
  },
  refreshButtonInner: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
