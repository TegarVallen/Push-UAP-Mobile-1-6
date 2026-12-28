import { useEffect, useState } from 'react';
import { Text } from 'react-native';

const JAM_BUKA = 8;
const JAM_TUTUP = 20;

export function StatusBuka() {
  const [sekarang, setSekarang] = useState(new Date());

  // useEffect: mulai timer saat komponen tampil, hentikan saat komponen hilang
  useEffect(() => {
    const timer = setInterval(() => setSekarang(new Date()), 1000);
    return () => clearInterval(timer);
  }, []); // [] = dijalankan sekali saja

  const jam = sekarang.getHours();
  const sedangBuka = jam >= JAM_BUKA && jam < JAM_TUTUP;
  const waktu = `${String(jam).padStart(2, '0')}.${String(sekarang.getMinutes()).padStart(2, '0')}`;

  return (
    // INLINE STYLE: warna berubah sesuai status buka
    <Text
      style={{
        backgroundColor: sedangBuka ? '#DCFCE7' : '#FEE2E2',
        color: sedangBuka ? '#166534' : '#991B1B',
        borderRadius: 14,
        fontWeight: '700',
        overflow: 'hidden',
        paddingHorizontal: 12,
        paddingVertical: 5,
      }}
    >
      {sedangBuka ? 'Buka' : 'Tutup'} · {waktu}
    </Text>
  );
}
