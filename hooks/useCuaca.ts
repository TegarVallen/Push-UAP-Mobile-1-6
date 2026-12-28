import { useCallback, useEffect, useState } from 'react';
import { muatCuaca } from '../services/cuaca';
import type { CuacaHarian, StatusMuat } from '../types/cuaca';

// CUSTOM HOOK: dipakai di beranda dan form supaya logika fetch tidak ditulis dua kali
export function useCuaca() {
  const [cuaca, setCuaca] = useState<CuacaHarian[]>([]);
  const [status, setStatus] = useState<StatusMuat>('memuat');

  // ASYNC FUNCTION: await menunggu data, catch menangkap reject
  const muatUlang = useCallback(async (): Promise<void> => {
    setStatus('memuat');
    try {
      const data = await muatCuaca();
      setCuaca(data);
      setStatus('berhasil');
    } catch (error) {
      console.log('Cuaca gagal dimuat:', error);
      setStatus('gagal');
    }
  }, []);

  useEffect(() => {
    muatUlang();
  }, [muatUlang]);

  return { cuaca, status, muatUlang };
}
