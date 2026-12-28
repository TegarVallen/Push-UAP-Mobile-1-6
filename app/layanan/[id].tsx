import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles, warna } from '../../constants/styles';
import { cariLayanan, formatRupiah, getInfoKategori } from '../../utils/kosmove';

export default function DetailLayanan() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>(); // ambil id dari alamat halaman
  const layanan = cariLayanan(id);

  if (!layanan) {
    return (
      <View style={styles.scroll}>
        <Text style={styles.kosong}>Layanan ini tidak ditemukan.</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.replace('/')}
          style={styles.tombolGaris}
        >
          <Text style={styles.tombolGarisTeks}>Ke beranda</Text>
        </Pressable>
      </View>
    );
  }

  const kategori = getInfoKategori(layanan.kategori);

  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[styles.ikonBox, { backgroundColor: kategori.warna + '1F' }]}>
          <Ionicons name={layanan.ikon} size={23} color={kategori.warna} />
        </View>
        <Text style={styles.judul}>{layanan.nama}</Text>
        <Text style={styles.subjudul}>{layanan.deskripsi}</Text>

        <Text style={styles.section}>Rincian</Text>
        <View style={styles.panel}>
          <View style={styles.panelBaris}>
            <Text style={styles.panelLabel}>Harga</Text>
            <Text style={styles.panelNilai}>{formatRupiah(layanan.harga)}</Text>
          </View>
          <View style={styles.panelBaris}>
            <Text style={styles.panelLabel}>Perkiraan waktu</Text>
            <Text style={styles.panelNilai}>{layanan.durasi}</Text>
          </View>
        </View>

        <Text style={styles.section}>Sudah termasuk</Text>
        {layanan.termasuk.map((isi) => (
          <View key={isi} style={styles.langkah}>
            <Ionicons name="checkmark-circle" size={22} color={warna.utama} />
            <Text style={[styles.langkahTeks, { marginLeft: 10 }]}>{isi}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.barBawah}>
        {/* back(): kembali ke halaman sebelumnya */}
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.tombolGaris}>
          <Text style={styles.tombolGarisTeks}>Kembali</Text>
        </Pressable>
        {/* push(): buka form dan bawa id layanan */}
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push({ pathname: '/pesan', params: { id: layanan.id } })}
          style={[styles.tombol, { flex: 1 }]}
        >
          <Text style={[styles.tombolTeks, { textAlign: 'center' }]}>Pesan layanan ini</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
