import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import { styles, warna } from '../constants/styles';
import type { Barang } from '../types/kosmove';

export function KartuBarang({ barang }: { barang: Barang }) {
  return (
    <View style={styles.barang}>
      <Ionicons name={barang.ikon} size={28} color={warna.utama} />
      <Text style={styles.barangNama}>{barang.nama}</Text>
      <Text style={styles.barangInfo}>
        {barang.jumlah} × {barang.beratKg} kg
      </Text>
    </View>
  );
}
