import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function IndexPage() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tlon</Text>
        <Text style={styles.subtitle}>Loading demos</Text>
      </View>
      
      <View style={styles.prototypeList}>
        <Link href="/watercooler" asChild>
          <TouchableOpacity style={styles.prototypeItem}>
            <View style={styles.prototypeHeader}>
              <Text style={styles.prototypeName}>Header</Text>
              <View style={styles.updatedBadge}>
                <Text style={styles.updatedBadgeText}>UPDATED</Text>
              </View>
            </View>
            <Text style={styles.prototypeDescription}>
              Animated loading header with counting text and pulse line
            </Text>
          </TouchableOpacity>
        </Link>

        <Link href="/watercooler-ii" asChild>
          <TouchableOpacity style={styles.prototypeItem}>
            <View style={styles.prototypeHeader}>
              <Text style={styles.prototypeName}>Header II</Text>
              <View style={styles.newBadge}>
                <Text style={styles.newBadgeText}>NEW</Text>
              </View>
            </View>
            <Text style={styles.prototypeDescription}>
              Enhanced header with smooth line transitions
            </Text>
          </TouchableOpacity>
        </Link>
        
        <Link href="/pill" asChild>
          <TouchableOpacity style={styles.prototypeItem}>
            <View style={styles.prototypeHeader}>
              <Text style={styles.prototypeName}>Pill</Text>
              <View style={styles.newBadge}>
                <Text style={styles.newBadgeText}>NEW</Text>
              </View>
            </View>
            <Text style={styles.prototypeDescription}>
              Chat interface with morphing scroll button to loading pill
            </Text>
          </TouchableOpacity>
        </Link>

        <Link href="/centered-pill" asChild>
          <TouchableOpacity style={styles.prototypeItem}>
            <View style={styles.prototypeHeader}>
              <Text style={styles.prototypeName}>Centered Pill</Text>
              <View style={styles.newBadge}>
                <Text style={styles.newBadgeText}>NEW</Text>
              </View>
            </View>
            <Text style={styles.prototypeDescription}>
              Same as Pill but with centered scroll button and loading pill
            </Text>
          </TouchableOpacity>
        </Link>

        <Link href="/simple-loading" asChild>
          <TouchableOpacity style={styles.prototypeItem}>
            <View style={styles.prototypeHeader}>
              <Text style={styles.prototypeName}>Simple Loading</Text>
              <View style={styles.newBadge}>
                <Text style={styles.newBadgeText}>NEW</Text>
              </View>
            </View>
            <Text style={styles.prototypeDescription}>
              A copy of the Header demo with identical loading animation
            </Text>
          </TouchableOpacity>
        </Link>

        <Link href="/simple-loading-2" asChild>
          <TouchableOpacity style={styles.prototypeItem}>
            <View style={styles.prototypeHeader}>
              <Text style={styles.prototypeName}>Simple Loading 2</Text>
              <View style={styles.newBadge}>
                <Text style={styles.newBadgeText}>NEW</Text>
              </View>
            </View>
            <Text style={styles.prototypeDescription}>
              Another copy of the Header demo for experimentation
            </Text>
          </TouchableOpacity>
        </Link>
      </View>
      
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingHorizontal: 20,
    paddingTop: 100,
  },
  header: {
    alignItems: 'flex-start',
    marginBottom: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    letterSpacing: 0.5,
  },
  prototypeList: {
    gap: 16,
  },
  prototypeItem: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 12,
    padding: 20,
  },
  prototypeItemDisabled: {
    backgroundColor: 'rgba(255,255,255,0.01)',
    borderColor: '#222',
  },
  prototypeName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 6,
    letterSpacing: -0.2,
  },
  prototypeNameDisabled: {
    color: '#444',
  },
  prototypeDescription: {
    fontSize: 14,
    color: '#888',
    lineHeight: 20,
  },
  prototypeDescriptionDisabled: {
    color: '#333',
  },
  prototypeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  newBadge: {
    backgroundColor: '#fff',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  newBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#000',
    letterSpacing: 0.5,
  },
  updatedBadge: {
    borderWidth: 1,
    borderColor: '#666',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  updatedBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#666',
    letterSpacing: 0.5,
  },
});
