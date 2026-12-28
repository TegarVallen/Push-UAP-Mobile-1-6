import { Image, Pressable, Text, View } from 'react-native';
import { styles } from '../constants/styles';
import type { Pesanan } from '../types/pesanan';
import { cariLayanan, formatRupiah } from '../utils/kosmove';

type Props = { pesanan: Pesanan; onHapus: (id: string) => void };

export function KartuPesanan({ pesanan, onHapus }: Props) {
  const layanan = cariLayanan(String(pesanan.layananId));

  return (
    <View style={[styles.panel, { marginBottom: 12, paddingVertical: 14 }]}>
      <Text style={styles.kartuJudul}>{layanan?.nama ?? 'Layanan'}</Text>
      {pesanan.foto ? (
        <Image source={{ uri: pesanan.foto.uri }} style={[styles.fotoBesar, { marginTop: 10 }]} />
      ) : null}
      <Text style={styles.kartuDeskripsi}>
        {pesanan.nama}, {pesanan.jadwal}, {pesanan.berat} kg{'\n'}
        {pesanan.asal} ke {pesanan.tujuan}
        {pesanan.koordinatAsal ? `\nTitik GPS: ${pesanan.koordinatAsal}` : ''}
        {pesanan.penerima ? `\nPenerima: ${pesanan.penerima.nama} (${pesanan.penerima.telepon})` : ''}
        {pesanan.dokumen ? `\nDokumen: ${pesanan.dokumen.nama}` : ''}
      </Text>
      <View style={styles.baris}>
        <Text style={styles.harga}>{layanan ? formatRupiah(layanan.harga) : '-'}</Text>
        <Pressable accessibilityRole="button" onPress={() => onHapus(pesanan.id)} style={styles.tombolGaris}>
          <Text style={styles.tombolGarisTeks}>Hapus</Text>
        </Pressable>
      </View>
    </View>
  );
}
