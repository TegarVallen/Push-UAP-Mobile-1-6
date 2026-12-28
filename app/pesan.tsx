import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CuacaJadwal } from '../components/CuacaJadwal';
import { PilihBarang } from '../components/PilihBarang';
import { styles, warna } from '../constants/styles';
import { daftarBarang } from '../data/kosmove';
import type { JumlahBarang } from '../types/kosmove';
import {
  buatPilihanJadwal,
  cariLayanan,
  formatRupiah,
  hitungTotalBerat,
  rekomendasiKendaraan,
} from '../utils/kosmove';

const pilihanJadwal = buatPilihanJadwal(5);

export default function FormPesan() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const layanan = cariLayanan(id);

  // useState: menyimpan isi form
  const [nama, setNama] = useState('');
  const [asal, setAsal] = useState('');
  const [tujuan, setTujuan] = useState('');
  const [jadwal, setJadwal] = useState(pilihanJadwal[0]);
  const [jumlah, setJumlah] = useState<JumlahBarang>({});
  const [sudahDikirim, setSudahDikirim] = useState(false);

  // Dihitung ulang otomatis setiap jumlah barang berubah
  const totalBerat = hitungTotalBerat(
    daftarBarang.map((barang) => ({ ...barang, jumlah: jumlah[barang.id] ?? 0 }))
  );

  const belumLengkap = !nama.trim() || !asal.trim() || !tujuan.trim() || totalBerat === 0;

  const ubahJumlah = (idBarang: string, selisih: number): void => {
    setJumlah((lama) => ({ ...lama, [idBarang]: Math.max(0, (lama[idBarang] ?? 0) + selisih) }));
  };

  const kirimPesanan = (): void => {
    setSudahDikirim(true);
    if (!layanan || belumLengkap) {
      return;
    }
    // replace(): form diganti halaman sukses, jadi tombol back tidak membuka form lagi
    router.replace({
      pathname: '/sukses',
      params: {
        id: layanan.id,
        nama: nama.trim(),
        asal: asal.trim(),
        tujuan: tujuan.trim(),
        jadwal,
        berat: totalBerat,
      },
    });
  };

  // ARRAY OF OBJECT: tiga input dibuat dengan map() supaya kodenya tidak berulang
  const daftarInput = [
    { label: 'Nama pemesan', contoh: 'Contoh: Rani', nilai: nama, ubah: setNama },
    { label: 'Alamat kos lama', contoh: 'Jalan, nomor, kecamatan', nilai: asal, ubah: setAsal },
    { label: 'Alamat kos baru', contoh: 'Jalan, nomor, kecamatan', nilai: tujuan, ubah: setTujuan },
  ];

  if (!layanan) {
    return (
      <View style={styles.scroll}>
        <Text style={styles.kosong}>Pilih layanan dulu dari beranda.</Text>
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

  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      <KeyboardAvoidingView behavior="padding" keyboardVerticalOffset={100} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <Text style={styles.kartuJudul}>{layanan.nama}</Text>

          {daftarInput.map((input) => (
            <View key={input.label}>
              <Text style={styles.inputLabel}>{input.label}</Text>
              <TextInput
                accessibilityLabel={input.label}
                onChangeText={input.ubah}
                placeholder={input.contoh}
                placeholderTextColor={warna.abu}
                style={styles.input}
                value={input.nilai}
              />
              {sudahDikirim && !input.nilai.trim() ? (
                <Text style={styles.pesanSalah}>{input.label} belum diisi</Text>
              ) : null}
            </View>
          ))}

          <Text style={styles.section}>Jadwal jemput</Text>
          <View style={styles.pilihanBaris}>
            {pilihanJadwal.map((tanggal) => {
              const dipilih = tanggal === jadwal;
              return (
                <Pressable
                  key={tanggal}
                  accessibilityRole="button"
                  accessibilityState={{ selected: dipilih }}
                  onPress={() => setJadwal(tanggal)}
                  style={[styles.pilihan, { backgroundColor: dipilih ? warna.utama : warna.putih }]}
                >
                  <Text style={{ color: dipilih ? warna.putih : warna.teks, fontWeight: '700' }}>
                    {tanggal}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Data dari API, berubah mengikuti jadwal yang dipilih */}
          <View style={{ marginTop: 12 }}>
            <CuacaJadwal jadwal={jadwal} />
          </View>

          <Text style={styles.section}>Barang yang dibawa</Text>
          <PilihBarang jumlah={jumlah} onUbah={ubahJumlah} />
          {sudahDikirim && totalBerat === 0 ? (
            <Text style={styles.pesanSalah}>Pilih minimal 1 barang</Text>
          ) : null}

          {totalBerat > 0 ? (
            <View style={styles.ringkasan}>
              <View style={styles.baris}>
                <Text style={styles.ringkasanLabel}>Total berat</Text>
                <Text style={styles.ringkasanNilai}>{totalBerat} kg</Text>
              </View>
              <View style={[styles.baris, { marginTop: 12 }]}>
                <Text style={styles.ringkasanLabel}>Kendaraan minimal</Text>
                <Text style={styles.ringkasanNilai}>{rekomendasiKendaraan(totalBerat)}</Text>
              </View>
            </View>
          ) : null}

          {/* back(): batal dan kembali ke detail layanan */}
          <Pressable
            accessibilityRole="button"
            onPress={() => router.back()}
            style={[styles.tombolGaris, { marginTop: 24 }]}
          >
            <Text style={styles.tombolGarisTeks}>Batal</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={styles.barBawah}>
        <View style={{ flex: 1 }}>
          <Text style={styles.harga}>{formatRupiah(layanan.harga)}</Text>
          {sudahDikirim && belumLengkap ? (
            <Text style={styles.pesanSalah}>Masih ada data yang kosong</Text>
          ) : null}
        </View>
        <Pressable accessibilityRole="button" onPress={kirimPesanan} style={styles.tombol}>
          <Text style={styles.tombolTeks}>Buat pesanan</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
