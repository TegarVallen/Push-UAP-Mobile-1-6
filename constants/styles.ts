import { StyleSheet } from 'react-native';

export const warna = {
  utama: '#0F766E',
  gelap: '#17324D',
  teks: '#152238',
  abu: '#5B6678',
  latar: '#F6F8FB',
  putih: '#FFFFFF',
  garis: '#E4E8EF',
};

// EXTERNAL STYLES: dipakai bersama oleh app/ dan components/
export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: warna.latar },
  scroll: { padding: 20, paddingBottom: 40 },

  // Header
  baris: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  merek: { color: warna.utama, fontSize: 22, fontWeight: '900', letterSpacing: 1 },
  judul: { color: warna.teks, fontSize: 28, fontWeight: '800', lineHeight: 34, marginTop: 18 },
  subjudul: { color: warna.abu, fontSize: 15, lineHeight: 22, marginTop: 6 },
  section: { color: warna.teks, fontSize: 19, fontWeight: '800', marginTop: 28, marginBottom: 12 },

  // Kartu layanan
  kartu: {
    backgroundColor: warna.putih,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
  },
  ikonBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  kartuIsi: { flex: 1 },
  kartuJudul: { color: warna.teks, fontSize: 16, fontWeight: '800' },
  kartuKategori: { fontSize: 13, fontWeight: '700', marginTop: 2 },
  kartuDeskripsi: { color: warna.abu, fontSize: 14, lineHeight: 20, marginVertical: 12 },
  harga: { color: warna.teks, fontSize: 18, fontWeight: '800' },
  tombol: {
    backgroundColor: warna.gelap,
    borderRadius: 10,
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 22,
  },
  tombolTeks: { color: warna.putih, fontSize: 15, fontWeight: '800' },

  // Kartu barang
  barang: {
    width: 124,
    backgroundColor: warna.putih,
    borderColor: warna.garis,
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginRight: 10,
  },
  barangNama: { color: warna.teks, fontSize: 14, fontWeight: '700', marginTop: 12 },
  barangInfo: { color: warna.abu, fontSize: 13, marginTop: 2 },

  // Ringkasan estimasi
  ringkasan: { backgroundColor: warna.gelap, borderRadius: 16, padding: 18, marginTop: 14 },
  ringkasanLabel: { color: '#CBD5E1', fontSize: 14 },
  ringkasanNilai: { color: warna.putih, fontSize: 18, fontWeight: '800' },

  // Langkah pemesanan
  langkah: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  langkahNomor: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: warna.utama,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  langkahAngka: { color: warna.putih, fontWeight: '800' },
  langkahTeks: { flex: 1, color: warna.teks, fontSize: 15 },
});
