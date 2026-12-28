import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import { styles, warna } from '../constants/styles';
import { useCuaca } from '../hooks/useCuaca';
import { getInfoCuaca, getSaranCuaca } from '../utils/cuaca';
import { StatusCuaca } from './StatusCuaca';

// Cuaca untuk tanggal jemput yang sedang dipilih di form
export function CuacaJadwal({ jadwal }: { jadwal: string }) {
  const { cuaca, status, muatUlang } = useCuaca();

  if (status !== 'berhasil') {
    return <StatusCuaca status={status} onCobaLagi={muatUlang} />;
  }

  const cuacaHari = cuaca.find((item) => item.hari === jadwal);
  if (!cuacaHari) {
    return <Text style={styles.cuacaTeks}>Prakiraan untuk tanggal ini belum tersedia.</Text>;
  }

  const info = getInfoCuaca(cuacaHari.kode);

  return (
    <View style={[styles.panel, styles.cuacaPanel]}>
      <Ionicons name={info.ikon} size={30} color={warna.utama} />
      <View style={{ flex: 1 }}>
        <Text style={styles.kartuJudul}>
          {info.label}, {cuacaHari.suhuMin}–{cuacaHari.suhuMaks}°C
        </Text>
        <Text style={styles.barangInfo}>Peluang hujan {cuacaHari.peluangHujan}% di Malang</Text>
        <Text style={[styles.cuacaTeks, { marginTop: 6 }]}>
          {getSaranCuaca(cuacaHari.peluangHujan)}
        </Text>
        <Text style={styles.cuacaSumber}>Data cuaca dari Open-Meteo</Text>
      </View>
    </View>
  );
}
