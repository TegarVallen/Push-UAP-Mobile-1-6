import type { ReactElement } from 'react';
import { Alert, FlatList, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KartuBarang } from '../components/KartuBarang';
import { KartuLayanan } from '../components/KartuLayanan';
import { styles } from '../constants/styles';
import { daftarBarang, daftarLayanan, langkahPemesanan } from '../data/kosmove';
import type { Layanan } from '../types/kosmove';
import { formatRupiah, hitungTotalBerat, rekomendasiKendaraan } from '../utils/kosmove';

export default function Beranda() {
  const sedangBuka: boolean = true;
  const totalBerat = hitungTotalBerat(daftarBarang);

  // CUSTOM FUNCTION: dijalankan saat tombol Pesan ditekan
  const pesanLayanan = (layanan: Layanan): void => {
    Alert.alert('Pesan layanan', `${layanan.nama}\n${formatRupiah(layanan.harga)}`);
  };

  // LOOP for: mengisi array tampilan sebelum return
  const tampilanLangkah: ReactElement[] = [];
  for (let i = 0; i < langkahPemesanan.length; i++) {
    tampilanLangkah.push(
      <View key={i} style={styles.langkah}>
        <View style={styles.langkahNomor}>
          <Text style={styles.langkahAngka}>{i + 1}</Text>
        </View>
        <Text style={styles.langkahTeks}>{langkahPemesanan[i]}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.baris}>
          <Text style={styles.merek}>KOSMOVE</Text>
          {/* INLINE STYLE: warna berubah sesuai status buka */}
          <Text
            style={{
              backgroundColor: sedangBuka ? '#DCFCE7' : '#FEE2E2',
              color: sedangBuka ? '#166534' : '#991B1B',
              borderRadius: 14,
              fontWeight: '700',
              overflow: 'hidden',
              paddingHorizontal: 12,
              paddingVertical: 5,
            }}
          >
            {sedangBuka ? 'Buka hari ini' : 'Tutup hari ini'}
          </Text>
        </View>
        <Text style={styles.judul}>Jasa & layanan pindahan kos</Text>
        <Text style={styles.subjudul}>Dari kos lama ke kos baru, barangmu kami yang urus.</Text>

        {/* LOOP map(): satu objek menjadi satu kartu */}
        <Text style={styles.section}>Layanan kami ({daftarLayanan.length})</Text>
        {daftarLayanan.map((layanan) => (
          <KartuLayanan key={layanan.id} layanan={layanan} onPesan={pesanLayanan} />
        ))}

        <Text style={styles.section}>Contoh barang pindahan</Text>
        <FlatList
          horizontal
          data={daftarBarang}
          keyExtractor={(barang) => barang.id}
          renderItem={({ item }) => <KartuBarang barang={item} />}
          showsHorizontalScrollIndicator={false}
        />

        <View style={styles.ringkasan}>
          <View style={styles.baris}>
            <Text style={styles.ringkasanLabel}>Total berat</Text>
            <Text style={styles.ringkasanNilai}>{totalBerat} kg</Text>
          </View>
          <View style={[styles.baris, { marginTop: 12 }]}>
            <Text style={styles.ringkasanLabel}>Kendaraan yang cocok</Text>
            <Text style={styles.ringkasanNilai}>{rekomendasiKendaraan(totalBerat)}</Text>
          </View>
        </View>

        <Text style={styles.section}>Cara pesan</Text>
        {tampilanLangkah}
      </ScrollView>
    </SafeAreaView>
  );
}
