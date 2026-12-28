import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles, warna } from '../constants/styles';
import { cariLayanan, formatRupiah, rekomendasiKendaraan } from '../utils/kosmove';

// Data yang dikirim dari form pemesanan
type DataPesanan = {
  id: string;
  nama: string;
  asal: string;
  tujuan: string;
  jadwal: string;
  berat: string;
};

export default function Sukses() {
  const router = useRouter();
  const pesanan = useLocalSearchParams<DataPesanan>();
  const layanan = cariLayanan(pesanan.id);

  const rincian = [
    { label: 'Layanan', nilai: layanan?.nama ?? '-' },
    { label: 'Pemesan', nilai: pesanan.nama },
    { label: 'Dari', nilai: pesanan.asal },
    { label: 'Ke', nilai: pesanan.tujuan },
    { label: 'Jadwal', nilai: pesanan.jadwal },
    { label: 'Total berat', nilai: `${pesanan.berat} kg` },
    { label: 'Kendaraan minimal', nilai: rekomendasiKendaraan(Number(pesanan.berat)) },
    { label: 'Harga', nilai: layanan ? formatRupiah(layanan.harga) : '-' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Ionicons name="checkmark-circle" size={56} color={warna.utama} />
        <Text style={styles.judul}>Pesanan dibuat</Text>
        <Text style={styles.subjudul}>Periksa lagi rincian pindahanmu di bawah ini.</Text>

        <View style={[styles.panel, { marginTop: 20 }]}>
          {rincian.map((baris) => (
            <View key={baris.label} style={[styles.panelBaris, { paddingVertical: 8 }]}>
              <Text style={styles.panelLabel}>{baris.label}</Text>
              <Text style={styles.panelNilai}>{baris.nilai}</Text>
            </View>
          ))}
        </View>

        {/* dismissTo(): tutup semua halaman di atas beranda */}
        <Pressable
          accessibilityRole="button"
          onPress={() => router.dismissTo('/')}
          style={[styles.tombol, { marginTop: 24 }]}
        >
          <Text style={[styles.tombolTeks, { textAlign: 'center' }]}>Kembali ke beranda</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
