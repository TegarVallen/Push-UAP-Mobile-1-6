import { ActivityIndicator, FlatList, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KartuPesanan } from '../components/KartuPesanan';
import { styles, warna } from '../constants/styles';
import { useRiwayat } from '../hooks/useRiwayat';

export default function Riwayat() {
  const { riwayat, memuat, galat, hapus } = useRiwayat();

  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      {memuat ? (
        <ActivityIndicator color={warna.utama} style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          contentContainerStyle={styles.scroll}
          data={riwayat}
          keyExtractor={(p) => p.id}
          renderItem={({ item }) => <KartuPesanan pesanan={item} onHapus={hapus} />}
          ListHeaderComponent={galat ? <Text style={styles.pesanSalah}>{galat}</Text> : undefined}
          ListEmptyComponent={<Text style={styles.kosong}>Belum ada pesanan. Pesan layanan dari beranda.</Text>}
        />
      )}
    </SafeAreaView>
  );
}
