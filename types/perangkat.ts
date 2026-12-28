// INTERFACE: hasil pembacaan GPS
export interface HasilLokasi {
  alamat: string;
  koordinat: string; // contoh: "-7.92130, 112.59950"
}

// INTERFACE: penerima barang di kos baru, diambil dari kontak HP
export interface Penerima {
  nama: string;
  telepon: string;
}

// INTERFACE: foto barang atau dokumen yang dilampirkan ke pesanan
export interface Lampiran {
  uri: string; // lokasi file di HP
  nama: string;
}
