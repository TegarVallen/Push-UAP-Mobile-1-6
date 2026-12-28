import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { warna } from '../constants/styles';
import { useKetukNotifikasi } from '../hooks/useKetukNotifikasi';

// Kerangka navigasi: setiap Stack.Screen mewakili satu file di folder app/
export default function RootLayout() {
  useKetukNotifikasi(); // notifikasi yang diketuk membuka halaman terkait

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: warna.latar },
          headerShadowVisible: false,
          headerStyle: { backgroundColor: warna.latar },
          headerTintColor: warna.teks,
        }}
      >
        <Stack.Screen name="index" options={{ title: 'KOSMOVE', headerShown: false }} />
        <Stack.Screen name="layanan/[id]" options={{ title: 'Detail layanan' }} />
        <Stack.Screen name="pesan" options={{ title: 'Form pemesanan' }} />
        <Stack.Screen name="riwayat" options={{ title: 'Riwayat pesanan' }} />
        <Stack.Screen name="notifikasi" options={{ title: 'Notifikasi' }} />
        <Stack.Screen name="sukses" options={{ title: 'Pesanan dibuat', headerShown: false }} />
      </Stack>
    </>
  );
}
