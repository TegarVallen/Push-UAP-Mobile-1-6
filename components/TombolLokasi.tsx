import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { styles, warna } from '../constants/styles';
import { ambilLokasi } from '../services/lokasi';
import type { HasilLokasi } from '../types/perangkat';

export function TombolLokasi({ onDapat }: { onDapat: (hasil: HasilLokasi) => void }) {
  const [memuat, setMemuat] = useState(false);
  const [galat, setGalat] = useState('');

  const tekan = (): void => {
    setMemuat(true);
    setGalat('');
    ambilLokasi()
      .then(onDapat)
      .catch((error: Error) => setGalat(error.message))
      .finally(() => setMemuat(false));
  };

  return (
    <View style={{ marginTop: 8 }}>
      <Pressable accessibilityRole="button" disabled={memuat} onPress={tekan} style={styles.tombolIkon}>
        {memuat ? (
          <ActivityIndicator color={warna.utama} />
        ) : (
          <Ionicons name="location" size={18} color={warna.utama} />
        )}
        <Text style={styles.tombolGarisTeks}>{memuat ? 'Mencari lokasi...' : 'Pakai lokasi saya'}</Text>
      </Pressable>
      {galat ? <Text style={styles.pesanSalah}>{galat}</Text> : null}
    </View>
  );
}
