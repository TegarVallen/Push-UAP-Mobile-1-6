import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { styles, warna } from '../constants/styles';
import type { Lampiran } from '../types/perangkat';
import type { NamaIkon } from '../types/kosmove';

type Props = {
  label: string;
  ikon: NamaIkon;
  berkas: Lampiran | null;
  ambil: () => Promise<Lampiran | null>; // kamera atau pemilih dokumen
  onUbah: (berkas: Lampiran | null) => void;
  pratinjau?: boolean;
};

// Satu komponen untuk foto barang dan dokumen, supaya kodenya tidak ditulis dua kali
export function PilihLampiran({ label, ikon, berkas, ambil, onUbah, pratinjau }: Props) {
  const [membuka, setMembuka] = useState(false);
  const [galat, setGalat] = useState('');

  const tekan = async (): Promise<void> => {
    setMembuka(true);
    setGalat('');
    try {
      const hasil = await ambil();
      if (hasil) onUbah(hasil);
    } catch (error) {
      setGalat(error instanceof Error ? error.message : 'Gagal membuka.');
    } finally {
      setMembuka(false);
    }
  };

  return (
    <View>
      {berkas ? (
        <View style={[styles.panel, { marginBottom: 8, paddingVertical: 12 }]}>
          {pratinjau ? <Image source={{ uri: berkas.uri }} style={styles.fotoBesar} /> : null}
          <Text style={styles.barangInfo}>{berkas.nama}</Text>
          <Pressable accessibilityRole="button" onPress={() => onUbah(null)} style={{ paddingTop: 10 }}>
            <Text style={styles.pesanSalah}>Hapus</Text>
          </Pressable>
        </View>
      ) : null}
      <Pressable accessibilityRole="button" disabled={membuka} onPress={tekan} style={styles.tombolIkon}>
        <Ionicons name={ikon} size={18} color={warna.utama} />
        <Text style={styles.tombolGarisTeks}>{label}</Text>
      </Pressable>
      {galat ? <Text style={styles.pesanSalah}>{galat}</Text> : null}
    </View>
  );
}
