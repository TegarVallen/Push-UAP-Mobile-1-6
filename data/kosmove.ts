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
    durasi: '3 - 5 jam',
    termasuk: ['2 petugas angkut', '1 mobil pickup', 'Bongkar muat di kedua kos'],
  },
  {
    id: 2,
    nama: 'Angkut Barang Besar',
    deskripsi: 'Kasur, lemari, atau kulkas mini. Termasuk 2 petugas dan pickup.',
    harga: 300000,
    kategori: 'angkut',
    ikon: 'bus',
    durasi: '2 - 4 jam',
    termasuk: ['2 petugas angkut', '1 mobil pickup', 'Selimut pelindung perabot'],
  },
  {
    id: 3,
    nama: 'Jasa Packing',
    deskripsi: 'Petugas membungkus dan menata barang supaya aman di jalan.',
    harga: 75000,
    kategori: 'packing',
    ikon: 'cube',
    durasi: '1 - 2 jam',
    termasuk: ['1 petugas packing', 'Kardus dan lakban', 'Label nama tiap kardus'],
  },
  {
    id: 4,
    nama: 'Antar Barang Kecil',
    deskripsi: 'Kirim paket atau barang titipan teman ke kos lain.',
    harga: 35000,
    kategori: 'antar',
    ikon: 'bicycle',
    durasi: 'Kurang dari 1 jam',
    termasuk: ['1 kurir motor', 'Box tertutup', 'Foto saat barang sampai'],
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
