import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CuacaJadwal } from '../components/CuacaJadwal';
import { PilihBarang } from '../components/PilihBarang';
import { PilihLampiran } from '../components/PilihLampiran';
import { PilihPenerima } from '../components/PilihPenerima';
import { TombolLokasi } from '../components/TombolLokasi';
import { styles, warna } from '../constants/styles';
import { daftarBarang } from '../data/kosmove';
import { ambilFoto, pilihDokumen, simpanPermanen } from '../services/berkas';
import { kirimNotifikasiPesanan } from '../services/notifikasi';
import { ambilNama, simpanNama, simpanPesanan } from '../services/penyimpanan';
import type { JumlahBarang } from '../types/kosmove';
import type { Lampiran, Penerima } from '../types/perangkat';
import type { Pesanan } from '../types/pesanan';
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
  const [koordinatAsal, setKoordinatAsal] = useState(''); // diisi dari GPS
  const [penerima, setPenerima] = useState<Penerima | null>(null); // diisi dari kontak
  const [foto, setFoto] = useState<Lampiran | null>(null); // diisi dari kamera
  const [dokumen, setDokumen] = useState<Lampiran | null>(null); // diisi dari file HP

  const [menyimpan, setMenyimpan] = useState(false);

  // Isi otomatis nama dari pesanan sebelumnya
  useEffect(() => {
    ambilNama()
      .then((tersimpan) => setNama((sekarang) => sekarang || (tersimpan ?? '')))
      .catch(() => {});
  }, []);

  // Dihitung ulang otomatis setiap jumlah barang berubah
  const totalBerat = hitungTotalBerat(
    daftarBarang.map((barang) => ({ ...barang, jumlah: jumlah[barang.id] ?? 0 }))
  );

  const belumLengkap = !nama.trim() || !asal.trim() || !tujuan.trim() || totalBerat === 0;

  const ubahJumlah = (idBarang: string, selisih: number): void => {
    setJumlah((lama) => ({ ...lama, [idBarang]: Math.max(0, (lama[idBarang] ?? 0) + selisih) }));
  };

  const kirimPesanan = async (): Promise<void> => {
    setSudahDikirim(true);
    if (!layanan || belumLengkap || menyimpan) {
      return;
    }
    setMenyimpan(true);
    let pesanan: Pesanan;
    try {
      const fotoTetap = foto ? await simpanPermanen(foto) : undefined;
      const dokumenTetap = dokumen ? await simpanPermanen(dokumen) : undefined;
      pesanan = {
        id: Date.now().toString(),
        layananId: layanan.id,
        nama: nama.trim(),
        asal: asal.trim(),
        tujuan: tujuan.trim(),
        jadwal,
        berat: totalBerat,
        dibuat: new Date().toISOString(),
        koordinatAsal: koordinatAsal || undefined,
        penerima: penerima ?? undefined,
        foto: fotoTetap,
        dokumen: dokumenTetap,
      };
      await simpanPesanan(pesanan);
    } catch {
      setMenyimpan(false);
      Alert.alert('Gagal menyimpan', 'Coba tekan Buat pesanan sekali lagi.');
      return;
    }
    // Kalau nama gagal disimpan, pesanan tetap dianggap berhasil
    await simpanNama(nama.trim()).catch(() => {});
    // Sama untuk notifikasi: izin ditolak tidak membatalkan pesanan
    await kirimNotifikasiPesanan(pesanan, layanan.nama).catch((error) =>
      console.log('Notifikasi gagal dikirim:', error)
    );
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
        koordinat: koordinatAsal,
        penerima: penerima ? `${penerima.nama} (${penerima.telepon})` : '',
        foto: foto ? 'Terlampir' : '',
        dokumen: dokumen?.nama ?? '',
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
                onChangeText={(teks) => {
                  input.ubah(teks);
                  // Alamat diketik ulang berarti koordinat GPS tidak berlaku lagi
                  if (input.ubah === setAsal) setKoordinatAsal('');
                }}
                placeholder={input.contoh}
                placeholderTextColor={warna.abu}
                style={styles.input}
                value={input.nilai}
              />
              {input.ubah === setAsal ? (
                <TombolLokasi
                  onDapat={(hasil) => {
                    setAsal(hasil.alamat);
                    setKoordinatAsal(hasil.koordinat);
                  }}
                />
              ) : null}
              {sudahDikirim && !input.nilai.trim() ? (
                <Text style={styles.pesanSalah}>{input.label} belum diisi</Text>
              ) : null}
            </View>
          ))}

          <Text style={styles.section}>Penerima di kos baru (opsional)</Text>
          <PilihPenerima penerima={penerima} onUbah={setPenerima} />

          <Text style={styles.section}>Foto barang (opsional)</Text>
          <PilihLampiran label="Ambil foto" ikon="camera" berkas={foto} ambil={ambilFoto} onUbah={setFoto} pratinjau />

          <Text style={styles.section}>Dokumen pendukung (opsional)</Text>
          <PilihLampiran label="Pilih dokumen" ikon="document-attach" berkas={dokumen} ambil={pilihDokumen} onUbah={setDokumen} />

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
