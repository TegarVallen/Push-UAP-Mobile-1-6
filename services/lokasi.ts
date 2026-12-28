import * as Location from 'expo-location';
import type { HasilLokasi } from '../types/perangkat';

const BATAS_WAKTU_MS = 15000;

// Promise buatan sendiri: reject() kalau GPS terlalu lama
function batasWaktu(ms: number): Promise<never> {
  return new Promise((_resolve, reject) => {
    setTimeout(() => reject(new Error('GPS terlalu lama. Coba di tempat yang lebih terbuka.')), ms);
  });
}

// Akses perangkat 1: GPS. Minta izin, ambil posisi, lalu ubah koordinat menjadi alamat
export async function ambilLokasi(): Promise<HasilLokasi> {
  const izin = await Location.requestForegroundPermissionsAsync();
  if (!izin.granted) {
    throw new Error('Izin lokasi ditolak. Aktifkan dari pengaturan HP atau ketik alamat manual.');
  }
  if (!(await Location.hasServicesEnabledAsync())) {
    throw new Error('GPS belum aktif. Nyalakan lokasi di HP lalu coba lagi.');
  }

  const posisi = await Promise.race([
    Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }),
    batasWaktu(BATAS_WAKTU_MS),
  ]);
  const { latitude, longitude } = posisi.coords;
  const koordinat = `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;

  // Kalau nama jalan gagal didapat (misalnya offline), koordinat tetap dipakai
  const [tempat] = await Location.reverseGeocodeAsync({ latitude, longitude }).catch(() => []);
  const alamat = [tempat?.street, tempat?.streetNumber, tempat?.district, tempat?.city]
    .filter(Boolean)
    .join(', ');

  return { alamat: alamat || koordinat, koordinat };
}
