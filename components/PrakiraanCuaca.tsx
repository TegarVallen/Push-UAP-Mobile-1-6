import { Ionicons } from '@expo/vector-icons';
import { FlatList, Text, View } from 'react-native';
import { styles, warna } from '../constants/styles';
import { useCuaca } from '../hooks/useCuaca';
import { cariHariTerbaik, getInfoCuaca } from '../utils/cuaca';
import { StatusCuaca } from './StatusCuaca';

// Prakiraan 5 hari ke depan di beranda
export function PrakiraanCuaca() {
  const { cuaca, status, muatUlang } = useCuaca();

  if (status !== 'berhasil') {
    return <StatusCuaca status={status} onCobaLagi={muatUlang} />;
  }

  const terbaik = cariHariTerbaik(cuaca);

  return (
    <View>
      <FlatList
        horizontal
        data={cuaca}
        keyExtractor={(item) => item.hari}
        renderItem={({ item }) => {
          const info = getInfoCuaca(item.kode);
          return (
            <View
              style={[
                styles.barang,
                { borderColor: item.hari === terbaik?.hari ? warna.utama : warna.garis },
              ]}
            >
              <Text style={styles.barangInfo}>{item.hari}</Text>
              <Ionicons name={info.ikon} size={28} color={warna.utama} style={{ marginTop: 8 }} />
              <Text style={styles.barangNama}>{info.label}</Text>
              <Text style={styles.barangInfo}>
                {item.suhuMin}–{item.suhuMaks}°C
              </Text>
              <Text style={styles.barangInfo}>Hujan {item.peluangHujan}%</Text>
            </View>
          );
        }}
        showsHorizontalScrollIndicator={false}
      />
      {terbaik ? (
        <Text style={[styles.cuacaTeks, { marginTop: 10 }]}>
          Peluang hujan terendah: {terbaik.hari} ({terbaik.peluangHujan}%)
        </Text>
      ) : null}
      <Text style={styles.cuacaSumber}>Kota Malang · Data cuaca dari Open-Meteo</Text>
    </View>
  );
}
