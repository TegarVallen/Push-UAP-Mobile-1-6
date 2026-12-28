import type { Lampiran, Penerima } from './perangkat';

export interface Pesanan {
  id: string;
  layananId: number;
  nama: string;
  asal: string;
  tujuan: string;
  jadwal: string;
  berat: number;
  dibuat: string;
  // Opsional supaya riwayat lama dari Modul 4 tetap terbaca
  koordinatAsal?: string;
  penerima?: Penerima;
  foto?: Lampiran;
  dokumen?: Lampiran;
}
