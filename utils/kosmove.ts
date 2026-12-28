import { daftarLayanan } from '../data/kosmove';
import type { Barang, KategoriLayanan, Layanan } from '../types/kosmove';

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

// Cari satu layanan dari id di alamat halaman, misalnya /layanan/2
export function cariLayanan(id: string): Layanan | undefined {
  return daftarLayanan.find((layanan) => layanan.id === Number(id));
}

// Saring layanan berdasarkan kata yang diketik di kotak pencarian
export function saringLayanan(kata: string): Layanan[] {
  const kunci = kata.trim().toLowerCase();
  return daftarLayanan.filter((layanan) =>
    `${layanan.nama} ${layanan.deskripsi}`.toLowerCase().includes(kunci)
  );
}

// Contoh hasil: "Sel, 29 Des"
export function formatTanggal(tanggal: Date): string {
  return tanggal.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' });
}

// LOOP for: ubah kembali "Sel, 29 Des" menjadi Date, untuk menjadwalkan pengingat
export function cariTanggalJadwal(jadwal: string): Date | undefined {
  for (let i = 0; i <= 7; i++) {
    const tanggal = new Date();
    tanggal.setDate(tanggal.getDate() + i);
    if (formatTanggal(tanggal) === jadwal) {
      return tanggal;
    }
  }
  return undefined;
}

// LOOP for: buat pilihan tanggal mulai besok, contoh "Sel, 29 Des"
export function buatPilihanJadwal(jumlahHari: number): string[] {
  const pilihan: string[] = [];
  for (let i = 1; i <= jumlahHari; i++) {
    const tanggal = new Date();
    tanggal.setDate(tanggal.getDate() + i);
    pilihan.push(formatTanggal(tanggal));
  }
  return pilihan;
}
