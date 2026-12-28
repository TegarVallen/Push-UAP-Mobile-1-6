import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { styles, warna } from '../constants/styles';
import { pilihKontak } from '../services/kontak';
import type { Penerima } from '../types/perangkat';

type Props = {
  penerima: Penerima | null;
  onUbah: (penerima: Penerima | null) => void;
};

export function PilihPenerima({ penerima, onUbah }: Props) {
  const [membuka, setMembuka] = useState(false);
  const [galat, setGalat] = useState('');

  const tekan = async (): Promise<void> => {
    setMembuka(true);
    setGalat('');
    try {
      const hasil = await pilihKontak();
      if (hasil) onUbah(hasil);
    } catch (error) {
      setGalat(error instanceof Error ? error.message : 'Kontak gagal dibuka.');
    } finally {
      setMembuka(false);
    }
  };

  return (
    <View>
      {penerima ? (
        <View style={[styles.panel, { marginBottom: 8, paddingVertical: 12 }]}>
          <Text style={styles.kartuJudul}>{penerima.nama}</Text>
          <Text style={styles.barangInfo}>{penerima.telepon}</Text>
          <Pressable accessibilityRole="button" onPress={() => onUbah(null)} style={{ paddingTop: 10 }}>
            <Text style={styles.pesanSalah}>Hapus penerima</Text>
          </Pressable>
        </View>
      ) : null}
      <Pressable accessibilityRole="button" disabled={membuka} onPress={tekan} style={styles.tombolIkon}>
        <Ionicons name="person-add" size={18} color={warna.utama} />
        <Text style={styles.tombolGarisTeks}>{penerima ? 'Ganti dari kontak' : 'Pilih dari kontak'}</Text>
      </Pressable>
      {galat ? <Text style={styles.pesanSalah}>{galat}</Text> : null}
    </View>
  );
}
