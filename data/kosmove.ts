import type { Barang, Layanan } from '../types/kosmove';

// ARRAY OF OBJECT: setiap objek wajib mengikuti type Layanan
export const daftarLayanan: Layanan[] = [
  {
    id: 1,
    nama: 'Pindahan Kos Reguler',
    deskripsi: 'Angkut barang satu kamar ke kos baru dalam satu kota.',
    harga: 150000,
    kategori: 'pindahan',
    ikon: 'home',
    populer: true,
  },
  {
    id: 2,
    nama: 'Angkut Barang Besar',
    deskripsi: 'Kasur, lemari, atau kulkas mini. Termasuk 2 petugas dan pickup.',
    harga: 300000,
    kategori: 'angkut',
    ikon: 'bus',
  },
  {
    id: 3,
    nama: 'Jasa Packing',
    deskripsi: 'Petugas membungkus dan menata barang supaya aman di jalan.',
    harga: 75000,
    kategori: 'packing',
    ikon: 'cube',
  },
  {
    id: 4,
    nama: 'Antar Barang Kecil',
    deskripsi: 'Kirim paket atau barang titipan teman ke kos lain.',
    harga: 35000,
    kategori: 'antar',
    ikon: 'bicycle',
  },
];

// ARRAY OF OBJECT: setiap objek wajib mengikuti type Barang
export const daftarBarang: Barang[] = [
  { id: 'B1', nama: 'Kasur Lipat', beratKg: 8, jumlah: 1, ikon: 'bed' },
  { id: 'B2', nama: 'Lemari Kecil', beratKg: 25, jumlah: 1, ikon: 'file-tray-stacked' },
  { id: 'B3', nama: 'Meja Belajar', beratKg: 12, jumlah: 1, ikon: 'desktop' },
  { id: 'B4', nama: 'Koper', beratKg: 10, jumlah: 2, ikon: 'briefcase' },
  { id: 'B5', nama: 'Kardus Buku', beratKg: 6, jumlah: 3, ikon: 'book' },
];

export const langkahPemesanan: string[] = [
  'Pilih layanan KOSMOVE',
  'Isi alamat kos lama dan kos baru',
  'Tentukan jadwal penjemputan',
  'Barang dijemput dan diantar petugas',
];
