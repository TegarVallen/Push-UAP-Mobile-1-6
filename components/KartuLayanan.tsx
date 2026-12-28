import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { styles, warna } from '../constants/styles';
import type { Layanan } from '../types/kosmove';
import { formatRupiah, getInfoKategori } from '../utils/kosmove';

type Props = {
  layanan: Layanan;
  onPilih: (layanan: Layanan) => void;
};

export function KartuLayanan({ layanan, onPilih }: Props) {
  const kategori = getInfoKategori(layanan.kategori);

  return (
    // External style + INLINE STYLE: garis tepi berubah kalau populer
    <View style={[styles.kartu, { borderColor: layanan.populer ? warna.utama : warna.garis }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View style={[styles.ikonBox, { backgroundColor: kategori.warna + '1F' }]}>
          <Ionicons name={layanan.ikon} size={23} color={kategori.warna} />
        </View>
        <View style={styles.kartuIsi}>
          <Text style={styles.kartuJudul}>{layanan.nama}</Text>
          <Text style={[styles.kartuKategori, { color: kategori.warna }]}>
            {kategori.label}
            {layanan.populer ? ' · Paling dipesan' : ''}
          </Text>
        </View>
      </View>

      <Text style={styles.kartuDeskripsi}>{layanan.deskripsi}</Text>

      <View style={styles.baris}>
        <Text style={styles.harga}>{formatRupiah(layanan.harga)}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Lihat ${layanan.nama}`}
          onPress={() => onPilih(layanan)}
          style={({ pressed }) => [styles.tombol, { opacity: pressed ? 0.75 : 1 }]}
        >
          <Text style={styles.tombolTeks}>Lihat</Text>
        </Pressable>
      </View>
    </View>
  );
}
