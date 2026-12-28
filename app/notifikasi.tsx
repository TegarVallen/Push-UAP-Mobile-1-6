import { useState } from 'react';
import { Linking, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../constants/styles';
import { useNotifikasi } from '../hooks/useNotifikasi';
import type { StatusIzin } from '../hooks/useNotifikasi';
import { kirimPercobaan, siapkanNotifikasi } from '../services/notifikasi';

const DETIK_PERCOBAAN = 5;

const teksStatus: Record<StatusIzin, { judul: string; isi: string }> = {
  memuat: { judul: 'Memeriksa izin...', isi: '' },
  aktif: {
    judul: 'Notifikasi aktif',
    isi: 'Kamu diberi tahu saat pesanan dibuat dan pada pagi hari jadwal jemput.',
  },
  belum: { judul: 'Notifikasi belum aktif', isi: 'Aktifkan supaya jadwal jemput tidak terlewat.' },
  ditolak: { judul: 'Izin notifikasi ditolak', isi: 'Izinkan notifikasi lewat pengaturan HP.' },
  tidakTersedia: {
    judul: 'Hanya tersedia di HP',
    isi: 'Buka KOSMOVE di HP Android atau iPhone untuk menerima notifikasi.',
  },
};

export default function HalamanNotifikasi() {
  const { status, pengingat, aktifkan } = useNotifikasi();
  const [pesan, setPesan] = useState('');

  const cobaNotifikasi = async (): Promise<void> => {
    try {
      await siapkanNotifikasi();
      await kirimPercobaan(DETIK_PERCOBAAN);
      setPesan(`Notifikasi muncul dalam ${DETIK_PERCOBAAN} detik. Coba kunci layar atau pindah aplikasi.`);
    } catch (error) {
      console.log('Percobaan gagal:', error);
      setPesan('Notifikasi gagal dikirim. Coba lagi.');
    }
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[styles.panel, { paddingVertical: 16 }]}>
          <Text style={styles.kartuJudul}>{teksStatus[status].judul}</Text>
          {teksStatus[status].isi ? (
            <Text style={[styles.cuacaTeks, { marginTop: 6 }]}>{teksStatus[status].isi}</Text>
          ) : null}

          {status === 'belum' ? (
            <Pressable accessibilityRole="button" onPress={aktifkan} style={[styles.tombol, { marginTop: 14 }]}>
              <Text style={[styles.tombolTeks, { textAlign: 'center' }]}>Aktifkan notifikasi</Text>
            </Pressable>
          ) : null}
          {status === 'ditolak' ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => Linking.openSettings()}
              style={[styles.tombol, { marginTop: 14 }]}
            >
              <Text style={[styles.tombolTeks, { textAlign: 'center' }]}>Buka pengaturan</Text>
            </Pressable>
          ) : null}
          {status === 'aktif' ? (
            <Pressable accessibilityRole="button" onPress={cobaNotifikasi} style={[styles.tombolGaris, { marginTop: 14 }]}>
              <Text style={styles.tombolGarisTeks}>Kirim notifikasi percobaan</Text>
            </Pressable>
          ) : null}
          {pesan ? <Text style={[styles.cuacaTeks, { marginTop: 10 }]}>{pesan}</Text> : null}
        </View>

        <Text style={styles.section}>Pengingat jemput ({pengingat.length})</Text>
        {pengingat.map((item) => (
          <View key={item.id} style={[styles.panel, { marginBottom: 10, paddingVertical: 14 }]}>
            <Text style={styles.kartuJudul}>{item.jadwal}</Text>
            <Text style={styles.barangInfo}>{item.judul}</Text>
          </View>
        ))}
        {pengingat.length === 0 ? (
          <Text style={styles.kosong}>Belum ada. Pengingat dibuat otomatis setelah kamu memesan.</Text>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
