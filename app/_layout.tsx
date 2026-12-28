import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { warna } from '../constants/styles';

// Kerangka navigasi: setiap Stack.Screen mewakili satu file di folder app/
export default function RootLayout() {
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
        <Stack.Screen name="sukses" options={{ title: 'Pesanan dibuat', headerShown: false }} />
      </Stack>
    </>
  );
}
