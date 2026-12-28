import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { styles, warna } from '../constants/styles';
import { daftarBarang } from '../data/kosmove';
import type { JumlahBarang } from '../types/kosmove';

type Props = {
  jumlah: JumlahBarang;
  onUbah: (id: string, selisih: number) => void;
};

export function PilihBarang({ jumlah, onUbah }: Props) {
  return (
    <View style={styles.panel}>
      {daftarBarang.map((barang) => {
        const banyak = jumlah[barang.id] ?? 0;
        return (
          <View key={barang.id} style={[styles.panelBaris, { minHeight: 60 }]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.kartuJudul}>{barang.nama}</Text>
              <Text style={styles.barangInfo}>{barang.beratKg} kg per barang</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Kurangi ${barang.nama}`}
              disabled={banyak === 0}
              onPress={() => onUbah(barang.id, -1)}
              style={[styles.tombolJumlah, { opacity: banyak === 0 ? 0.35 : 1 }]}
            >
              <Ionicons name="remove" size={20} color={warna.teks} />
            </Pressable>
            <Text style={[styles.kartuJudul, { minWidth: 20, textAlign: 'center' }]}>{banyak}</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Tambah ${barang.nama}`}
              onPress={() => onUbah(barang.id, 1)}
              style={styles.tombolJumlah}
            >
              <Ionicons name="add" size={20} color={warna.teks} />
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}
