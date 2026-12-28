import * as Notifications from 'expo-notifications';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { notifikasiTersedia } from '../services/notifikasi';

// CUSTOM HOOK: membuka halaman yang tertulis di data notifikasi saat diketuk
export function useKetukNotifikasi() {
  const router = useRouter();

  useEffect(() => {
    if (!notifikasiTersedia) {
      return;
    }

    const bukaHalaman = (respon: Notifications.NotificationResponse): void => {
      const url = respon.notification.request.content.data?.url;
      if (typeof url === 'string') {
        router.push(url);
        Notifications.clearLastNotificationResponse(); // supaya tidak terbuka dua kali
      }
    };

    // Aplikasi dibuka dari keadaan tertutup lewat notifikasi
    const terakhir = Notifications.getLastNotificationResponse();
    if (terakhir) {
      bukaHalaman(terakhir);
    }

    // Aplikasi sedang berjalan saat notifikasi diketuk
    const langganan = Notifications.addNotificationResponseReceivedListener(bukaHalaman);
    return () => langganan.remove();
  }, [router]);
}
