import type { CuacaHarian } from '../types/cuaca';
import type { NamaIkon } from '../types/kosmove';

// Mengubah kode cuaca WMO menjadi teks dan ikon
export function getInfoCuaca(kode: number): { label: string; ikon: NamaIkon } {
  if (kode === 0) return { label: 'Cerah', ikon: 'sunny' };
  if (kode <= 2) return { label: 'Cerah berawan', ikon: 'partly-sunny' };
  if (kode === 3) return { label: 'Berawan', ikon: 'cloud' };
  if (kode <= 48) return { label: 'Berkabut', ikon: 'cloud' };
  if (kode <= 57) return { label: 'Gerimis', ikon: 'rainy' };
  if (kode <= 94) return { label: 'Hujan', ikon: 'rainy' };
  return { label: 'Hujan petir', ikon: 'thunderstorm' };
}

// LOOP for...of: cari hari dengan peluang hujan paling kecil
export function cariHariTerbaik(cuaca: CuacaHarian[]): CuacaHarian | undefined {
  let terbaik: CuacaHarian | undefined;
  for (const hari of cuaca) {
    if (!terbaik || hari.peluangHujan < terbaik.peluangHujan) {
      terbaik = hari;
    }
  }
  return terbaik;
}

// Saran untuk pengguna berdasarkan peluang hujan
export function getSaranCuaca(peluangHujan: number): string {
  if (peluangHujan >= 60) {
    return 'Bungkus barang elektronik dan buku dengan plastik, atau pilih hari lain.';
  } else if (peluangHujan >= 30) {
    return 'Siapkan plastik untuk barang yang tidak boleh basah.';
  } else {
    return 'Cuaca cukup aman untuk pindahan.';
  }
}
