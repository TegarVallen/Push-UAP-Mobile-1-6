import { useRouter } from 'expo-router';
import { useState } from 'react';
import type { ReactElement } from 'react';
import { FlatList, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KartuBarang } from '../components/KartuBarang';
import { KartuLayanan } from '../components/KartuLayanan';
import { PrakiraanCuaca } from '../components/PrakiraanCuaca';
import { StatusBuka } from '../components/StatusBuka';
import { styles, warna } from '../constants/styles';
import { daftarBarang, langkahPemesanan } from '../data/kosmove';
import type { Layanan } from '../types/kosmove';
import { hitungTotalBerat, rekomendasiKendaraan, saringLayanan } from '../utils/kosmove';

export default function Beranda() {
  const router = useRouter();
  const [kataCari, setKataCari] = useState(''); // useState: isi kotak pencarian
  const hasilCari = saringLayanan(kataCari);
  const totalBerat = hitungTotalBerat(daftarBarang);

  // push(): buka halaman detail di atas beranda
  const bukaDetail = (layanan: Layanan): void => {
    router.push({ pathname: '/layanan/[id]', params: { id: layanan.id } });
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
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.baris}>
          <Text style={styles.merek}>KOSMOVE</Text>
          <StatusBuka />
        </View>
        <Text style={styles.judul}>Jasa & layanan pindahan kos</Text>
        <Text style={styles.subjudul}>Dari kos lama ke kos baru, barangmu kami yang urus.</Text>

        <View style={{ flexDirection: 'row', gap: 10, marginTop: 18 }}>
          <Pressable accessibilityRole="button" onPress={() => router.push('/riwayat')} style={[styles.tombolGaris, { flex: 1 }]}>
            <Text style={styles.tombolGarisTeks}>Riwayat</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={() => router.push('/notifikasi')} style={[styles.tombolGaris, { flex: 1 }]}>
            <Text style={styles.tombolGarisTeks}>Notifikasi</Text>
          </Pressable>
        </View>

        <TextInput
          accessibilityLabel="Cari layanan"
          onChangeText={setKataCari}
          placeholder="Cari layanan, misalnya packing"
          placeholderTextColor={warna.abu}
          style={[styles.input, { marginTop: 18 }]}
          value={kataCari}
        />

        {/* LOOP map(): satu objek menjadi satu kartu */}
        <Text style={styles.section}>Layanan kami ({hasilCari.length})</Text>
        {hasilCari.map((layanan) => (
          <KartuLayanan key={layanan.id} layanan={layanan} onPilih={bukaDetail} />
        ))}
        {hasilCari.length === 0 ? (
          <Text style={styles.kosong}>Layanan tidak ditemukan. Coba kata lain, misalnya kasur.</Text>
        ) : null}

        {/* Data dari API Open-Meteo */}
        <Text style={styles.section}>Cuaca untuk pindahan</Text>
        <PrakiraanCuaca />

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
