import * as DocumentPicker from 'expo-document-picker';
import { Directory, File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';
import type { Lampiran } from '../types/perangkat';

// Akses perangkat: kamera. Hasil null berarti pengguna batal memotret
export async function ambilFoto(): Promise<Lampiran | null> {
  const izin = await ImagePicker.requestCameraPermissionsAsync();
  if (!izin.granted) {
    throw new Error('Izin kamera ditolak. Aktifkan dari pengaturan HP.');
  }
  const hasil = await ImagePicker.launchCameraAsync({ quality: 0.5 });
  if (hasil.canceled) {
    return null;
  }
  const { uri, fileName } = hasil.assets[0];
  return { uri, nama: fileName ?? `foto-${Date.now()}.jpg` };
}

// Akses perangkat: penyimpanan dokumen. Hanya PDF atau gambar
export async function pilihDokumen(): Promise<Lampiran | null> {
  const hasil = await DocumentPicker.getDocumentAsync({
    type: ['application/pdf', 'image/*'],
    copyToCacheDirectory: true,
  });
  if (hasil.canceled) {
    return null;
  }
  const { uri, name } = hasil.assets[0];
  return { uri, nama: name };
}

// File dari kamera dan pemilih dokumen ada di cache yang bisa dihapus HP,
// jadi disalin ke folder dokumen aplikasi supaya tetap ada setelah dibuka lagi
export async function simpanPermanen(berkas: Lampiran): Promise<Lampiran> {
  if (Platform.OS === 'web') {
    return berkas;
  }
  const folder = new Directory(Paths.document, 'lampiran');
  folder.create({ idempotent: true, intermediates: true });
  const aman = berkas.nama.replace(/[^\w.-]/g, '_');
  const tujuan = new File(folder, `${Date.now()}-${aman}`);
  await new File(berkas.uri).copy(tujuan);
  return { uri: tujuan.uri, nama: berkas.nama };
}
