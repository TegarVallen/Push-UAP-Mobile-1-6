import type { Barang, KategoriLayanan } from '../types/kosmove';

// CUSTOM FUNCTION: 150000 -> "Rp 150.000"
export function formatRupiah(nilai: number): string {
  return `Rp ${nilai.toLocaleString('id-ID')}`;
}

// CUSTOM FUNCTION + LOOP for...of: jumlahkan (berat x jumlah) semua barang
export function hitungTotalBerat(barang: Barang[]): number {
  let total = 0;
  for (const item of barang) {
    total += item.beratKg * item.jumlah;
  }
  return total;
}

// CUSTOM FUNCTION + if/else: pilih kendaraan dari total berat
export function rekomendasiKendaraan(totalBerat: number): string {
  if (totalBerat <= 20) {
    return 'Motor + Box';
  } else if (totalBerat <= 100) {
    return 'Mobil Pickup';
  } else {
    return 'Truk Engkel';
  }
}

// CUSTOM FUNCTION + switch: label dan warna untuk tiap kategori
export function getInfoKategori(kategori: KategoriLayanan): { label: string; warna: string } {
  switch (kategori) {
    case 'pindahan':
      return { label: 'Pindahan', warna: '#0F766E' };
    case 'angkut':
      return { label: 'Barang Besar', warna: '#1D4ED8' };
    case 'packing':
      return { label: 'Packing', warna: '#B45309' };
    case 'antar':
      return { label: 'Antar', warna: '#6D28D9' };
  }
}
