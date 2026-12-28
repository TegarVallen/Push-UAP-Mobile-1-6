import { Contact, requestPermissionsAsync } from 'expo-contacts';
import type { Penerima } from '../types/perangkat';

// Akses perangkat 2: daftar kontak. Hasil null berarti pengguna menutup pemilih kontak
export async function pilihKontak(): Promise<Penerima | null> {
  const izin = await requestPermissionsAsync();
  if (!izin.granted) {
    throw new Error('Izin kontak ditolak. Aktifkan dari pengaturan HP.');
  }

  const kontak = await Contact.presentPicker();
  if (!kontak) {
    return null;
  }

  const [nama, nomor] = await Promise.all([kontak.getFullName(), kontak.getPhones()]);
  const telepon = nomor[0]?.number;
  if (!telepon) {
    throw new Error('Kontak ini tidak punya nomor telepon. Pilih kontak lain.');
  }

  return { nama: nama || telepon, telepon };
}
