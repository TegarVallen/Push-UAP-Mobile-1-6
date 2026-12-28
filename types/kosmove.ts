import type { Ionicons } from '@expo/vector-icons';

// Union type: kategori hanya boleh salah satu dari 4 nilai ini
export type KategoriLayanan = 'pindahan' | 'angkut' | 'packing' | 'antar';

// Semua nama ikon Ionicons yang valid (VS Code memberi autocomplete)
export type NamaIkon = keyof typeof Ionicons.glyphMap;

// Bentuk satu objek layanan
export type Layanan = {
  readonly id: number; // readonly = tidak bisa diubah
  nama: string;
  deskripsi: string;
  harga: number;
  kategori: KategoriLayanan;
  ikon: NamaIkon;
  populer?: boolean; // ? = opsional
  durasi: string;
  termasuk: string[];
};

// Bentuk satu objek barang pindahan
export type Barang = {
  readonly id: string;
  nama: string;
  beratKg: number;
  jumlah: number;
  ikon: NamaIkon;
};

// Jumlah tiap barang di form, contoh: { B1: 1, B4: 2 }
export type JumlahBarang = Record<string, number>;
