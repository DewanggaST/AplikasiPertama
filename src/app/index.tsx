import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Link } from 'expo-router';

export default function HomeScreen() {
  const [hitungan, setHitungan] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.judul}>Home Screen</Text>
      <Link href="/about" style={styles.tombol}>
      Go to About  
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1d6f20',
  },
  judul: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#6b6b6b',
  },
  angka: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#007AFF',
  },
  tombol: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    textDecorationLine: 'none',
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  teksTombol: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});