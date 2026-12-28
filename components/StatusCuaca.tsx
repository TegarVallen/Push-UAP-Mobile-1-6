import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { styles, warna } from '../constants/styles';
import type { StatusMuat } from '../types/cuaca';

type Props = {
  status: StatusMuat;
  onCobaLagi: () => void;
};

// Tampilan saat data cuaca masih dimuat atau gagal dimuat
export function StatusCuaca({ status, onCobaLagi }: Props) {
  if (status === 'memuat') {
    return (
      <View style={[styles.panel, styles.cuacaPanel]}>
        <ActivityIndicator color={warna.utama} />
        <Text style={styles.cuacaTeks}>Memuat prakiraan cuaca...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.panel, styles.cuacaPanel]}>
      <Text style={styles.cuacaTeks}>Cuaca gagal dimuat. Periksa koneksi internetmu.</Text>
      <Pressable accessibilityRole="button" onPress={onCobaLagi} style={styles.tombolGaris}>
        <Text style={styles.tombolGarisTeks}>Coba lagi</Text>
      </Pressable>
    </View>
  );
}
