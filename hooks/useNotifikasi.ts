import * as Notifications from 'expo-notifications';
import { useCallback, useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { ambilPengingat, notifikasiTersedia, siapkanNotifikasi } from '../services/notifikasi';
import type { Pengingat } from '../services/notifikasi';

export type StatusIzin = 'memuat' | 'aktif' | 'belum' | 'ditolak' | 'tidakTersedia';

// CUSTOM HOOK: status izin dan daftar pengingat untuk halaman Notifikasi
export function useNotifikasi() {
  const [status, setStatus] = useState<StatusIzin>(notifikasiTersedia ? 'memuat' : 'tidakTersedia');
  const [pengingat, setPengingat] = useState<Pengingat[]>([]);

  const muat = useCallback(async (): Promise<void> => {
    if (!notifikasiTersedia) {
      return;
    }
    try {
      const izin = await Notifications.getPermissionsAsync();
      if (izin.granted) {
        setStatus('aktif');
      } else {
        setStatus(izin.canAskAgain ? 'belum' : 'ditolak');
      }
      setPengingat(await ambilPengingat());
    } catch (error) {
      console.log('Status notifikasi gagal dibaca:', error);
      setStatus('belum');
    }
  }, []);

  useEffect(() => {
    muat();
    // Cek ulang saat pengguna kembali dari pengaturan HP
    const langganan = AppState.addEventListener('change', (keadaan) => {
      if (keadaan === 'active') {
        muat();
      }
    });
    return () => langganan.remove();
  }, [muat]);

  const aktifkan = async (): Promise<void> => {
    await siapkanNotifikasi();
    await muat();
  };

  return { status, pengingat, aktifkan };
}
