import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [hitungan, setHitungan] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.judul}>Halo, Ini Aplikasi Pertamaku!</Text>
      <Text style={styles.angka}>{hitungan}</Text>

      <TouchableOpacity 
        style={styles.tombol} 
        onPress={() => setHitungan(hitungan + 1)}
      >
        <Text style={styles.teksTombol}>Tambah Angka</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  judul: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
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
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  teksTombol: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});