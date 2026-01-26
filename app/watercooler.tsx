import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { WatercoolerHeader } from '@/components/WatercoolerHeader';
import { mockMessages, type Message } from '@/data/messages';

export default function WatercoolerDemo() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });
  const [isAnimating, setIsAnimating] = useState(false);
  const [headerKey, setHeaderKey] = useState(0);
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [isAtBottom, setIsAtBottom] = useState(false);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const flatListRef = useRef<FlatList>(null);
  const buttonOpacity = useSharedValue(1);

  if (!loaded) {
    return null;
  }

  const handleScroll = (event: any) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const threshold = 5; // Very small threshold - almost at actual bottom
    const isNearBottom = contentOffset.y + layoutMeasurement.height >= contentSize.height - threshold;
    
    if (isNearBottom !== isAtBottom) {
      setIsAtBottom(isNearBottom);
      
      // Animate button opacity
      buttonOpacity.value = withTiming(isNearBottom ? 0 : 1, { duration: 300 });

      // Trigger header animation and load more messages when reaching bottom
      if (isNearBottom && !isAnimating && !hasLoadedOnce) {
        setIsAnimating(true);
        setHeaderKey(prev => prev + 1); // Force re-mount to restart animation
        setHasLoadedOnce(true);
        
        // Load more messages after animation
        setTimeout(() => {
          const uniqueStart = Date.now() + Math.floor(Math.random() * 10000);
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
        }, 2500); // Wait for header animation to complete
      }
    }
  };

  const handleAnimationComplete = () => {
    setIsAnimating(false);
  };

  const scrollToBottom = () => {
    flatListRef.current?.scrollToOffset({
      offset: Number.MAX_SAFE_INTEGER,
      animated: true,
    });
  };

  const handleButtonPress = () => {
    if (hasLoadedOnce) {
      // Just scroll to bottom if already loaded once
      scrollToBottom();
    } else {
      // First time: scroll to bottom then load more messages
      scrollToBottom();
      setTimeout(() => {
        if (!isAnimating) {
          setIsAnimating(true);
          setHeaderKey(prev => prev + 1);
          setHasLoadedOnce(true);

          setTimeout(() => {
            const uniqueStart = Date.now() + Math.floor(Math.random() * 10000);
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
          }, 2500);
        }
      }, 500);
    }
  };

  const animatedButtonStyle = useAnimatedStyle(() => ({
    opacity: buttonOpacity.value,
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

      <View style={styles.headerContainer}>
        <WatercoolerHeader 
          key={headerKey}
          onAnimationComplete={handleAnimationComplete}
          shouldAnimate={isAnimating}
        />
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
            />

            {/* Scroll to Bottom Button */}
            <Animated.View style={[styles.scrollButton, animatedButtonStyle]}>
              <TouchableOpacity
                style={styles.scrollButtonInner}
                onPress={handleButtonPress}
                activeOpacity={0.8}
              >
                <Ionicons name="chevron-down" size={16} color="#666" />
              </TouchableOpacity>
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
  headerContainer: {
    paddingTop: 70,
    paddingBottom: -1,
    marginBottom: 0,
    backgroundColor: '#000',
  },
  messagesList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  messagesContent: {
    paddingBottom: 80,
    paddingTop: 20,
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
  backButton: {
    position: 'absolute',
    top: 54,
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
    top: 54,
    right: 0,
    zIndex: 100,
  },
  refreshButtonInner: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollButton: {
    position: 'absolute',
    bottom: 40,
    right: 20,
    zIndex: 100,
  },
  scrollButtonInner: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#000',
    borderWidth: 1,
    borderColor: '#666',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
