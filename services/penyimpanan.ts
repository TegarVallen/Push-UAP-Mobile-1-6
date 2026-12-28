import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Pesanan } from '../types/pesanan';

const KUNCI_RIWAYAT = 'kosmove:riwayat';
const KUNCI_NAMA = 'kosmove:nama';

// Data disimpan sebagai teks JSON, jadi tetap ada setelah aplikasi ditutup
export async function ambilRiwayat(): Promise<Pesanan[]> {
  const teks = await AsyncStorage.getItem(KUNCI_RIWAYAT);
  return teks ? (JSON.parse(teks) as Pesanan[]) : [];
}

export async function simpanPesanan(pesanan: Pesanan): Promise<void> {
  const lama = await ambilRiwayat();
  await AsyncStorage.setItem(KUNCI_RIWAYAT, JSON.stringify([pesanan, ...lama]));
}

export async function hapusPesanan(id: string): Promise<Pesanan[]> {
  const baru = (await ambilRiwayat()).filter((p) => p.id !== id);
  await AsyncStorage.setItem(KUNCI_RIWAYAT, JSON.stringify(baru));
  return baru;
}

export const ambilNama = () => AsyncStorage.getItem(KUNCI_NAMA);
export const simpanNama = (nama: string) => AsyncStorage.setItem(KUNCI_NAMA, nama);
