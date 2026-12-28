import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import type { Pesanan } from '../types/pesanan';
import { cariTanggalJadwal } from '../utils/kosmove';

const KANAL = 'pesanan';
const JAM_PENGINGAT = 7; // pukul 07.00 di hari jemput

export const notifikasiTersedia = Platform.OS !== 'web';

// PENANGANAN: tetap tampilkan notifikasi walaupun aplikasi sedang dibuka
if (notifikasiTersedia) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

// Minta izin ke pengguna. Hasil true berarti notifikasi boleh dikirim
export async function siapkanNotifikasi(): Promise<boolean> {
  if (!notifikasiTersedia) {
    return false;
  }
  // Android wajib punya kanal dulu, baru permintaan izinnya muncul
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(KANAL, {
      name: 'Pesanan KOSMOVE',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  const izin = await Notifications.getPermissionsAsync();
  if (izin.granted) {
    return true;
  }
  const jawaban = await Notifications.requestPermissionsAsync();
  return jawaban.granted;
}

const idPengingat = (idPesanan: string): string => `pengingat-${idPesanan}`;

// Dikirim setelah pesanan tersimpan: satu langsung, satu lagi di hari jemput
export async function kirimNotifikasiPesanan(pesanan: Pesanan, namaLayanan: string): Promise<void> {
  if (!(await siapkanNotifikasi())) {
    return;
  }

  // 1. NOTIFIKASI LANGSUNG
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Pesanan berhasil dibuat',
      body: `${namaLayanan} dijadwalkan ${pesanan.jadwal}.`,
      data: { url: '/riwayat' }, // halaman yang dibuka saat diketuk
    },
    trigger: { channelId: KANAL },
  });

  // 2. NOTIFIKASI TERJADWAL
  const waktu = cariTanggalJadwal(pesanan.jadwal);
  if (!waktu) {
    return;
  }
  waktu.setHours(JAM_PENGINGAT, 0, 0, 0);
  if (waktu.getTime() <= Date.now()) {
    return;
  }
  await Notifications.scheduleNotificationAsync({
    identifier: idPengingat(pesanan.id), // id tetap, supaya bisa dibatalkan
    content: {
      title: 'Hari ini jadwal pindahanmu',
      body: `Siapkan barangmu di ${pesanan.asal}.`,
      data: { url: '/riwayat', jadwal: `${pesanan.jadwal}, pukul 07.00` },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: waktu,
      channelId: KANAL,
    },
  });
}

// Dipakai saat pesanan dihapus dari riwayat
export async function batalkanPengingat(idPesanan: string): Promise<void> {
  if (notifikasiTersedia) {
    await Notifications.cancelScheduledNotificationAsync(idPengingat(idPesanan));
  }
}

// Untuk demo: muncul setelah beberapa detik, termasuk saat aplikasi ditutup
export async function kirimPercobaan(detik: number): Promise<void> {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Percobaan KOSMOVE',
      body: 'Notifikasi di HP ini berfungsi. Ketuk untuk membuka riwayat.',
      data: { url: '/riwayat' },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: detik,
      channelId: KANAL,
    },
  });
}

export type Pengingat = { id: string; judul: string; jadwal: string };

// Semua pengingat jemput yang masih menunggu
export async function ambilPengingat(): Promise<Pengingat[]> {
  const terjadwal = await Notifications.getAllScheduledNotificationsAsync();
  return terjadwal
    .filter((item) => item.identifier.startsWith('pengingat-'))
    .map((item) => ({
      id: item.identifier,
      judul: item.content.body ?? 'Pengingat pindahan',
      jadwal: String(item.content.data?.jadwal ?? ''),
    }));
}
