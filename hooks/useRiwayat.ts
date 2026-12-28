import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ambilRiwayat, hapusPesanan } from '../services/penyimpanan';
import type { Pesanan } from '../types/pesanan';

export function useRiwayat() {
  const [riwayat, setRiwayat] = useState<Pesanan[]>([]);
  const [memuat, setMemuat] = useState(true);
  const [galat, setGalat] = useState('');

  // Baca ulang setiap halaman dibuka
  useFocusEffect(
    useCallback(() => {
      ambilRiwayat()
        .then(setRiwayat)
        .catch(() => setGalat('Riwayat gagal dibaca.'))
        .finally(() => setMemuat(false));
    }, [])
  );

  const hapus = (id: string) => {
    hapusPesanan(id)
      .then(setRiwayat)
      .catch(() => setGalat('Pesanan gagal dihapus.'));
  };

  return { riwayat, memuat, galat, hapus };
}
