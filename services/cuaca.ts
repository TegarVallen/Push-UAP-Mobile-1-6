import type { CuacaHarian, ResponCuaca } from '../types/cuaca';
import { formatTanggal } from '../utils/kosmove';

// ENDPOINT EKSTERNAL: prakiraan 6 hari untuk Kota Malang, tanpa API key
const ENDPOINT =
  'https://api.open-meteo.com/v1/forecast?latitude=-7.98&longitude=112.63' +
  '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max' +
  '&timezone=Asia%2FJakarta&forecast_days=6';

const BATAS_WAKTU_MS = 10000;

// Promise.resolve() kalau server menjawab normal, Promise.reject() kalau tidak
function cekRespon(respon: Response): Promise<Response> {
  if (respon.ok) {
    return Promise.resolve(respon);
  }
  return Promise.reject(new Error(`Server menjawab dengan kode ${respon.status}`));
}

// Memasukkan data JSON ke dalam array of object CuacaHarian
function ubahKeObjek(data: ResponCuaca): CuacaHarian[] {
  const hasil: CuacaHarian[] = [];
  const { daily } = data;
  // Mulai dari 1 karena data ke-0 adalah hari ini, sedangkan jemput paling cepat besok
  for (let i = 1; i < daily.time.length; i++) {
    hasil.push({
      hari: formatTanggal(new Date(`${daily.time[i]}T00:00:00`)),
      kode: daily.weather_code[i],
      suhuMin: Math.round(daily.temperature_2m_min[i]),
      suhuMaks: Math.round(daily.temperature_2m_max[i]),
      peluangHujan: daily.precipitation_probability_max[i],
    });
  }
  return hasil;
}

// fetch() dan json() adalah ASYNC FUNCTION BAWAAN, hasilnya diolah dengan .then()
function ambilCuaca(): Promise<CuacaHarian[]> {
  return fetch(ENDPOINT)
    .then(cekRespon)
    .then((respon) => respon.json())
    .then((data: ResponCuaca) => ubahKeObjek(data));
}

// Promise buatan sendiri: reject() kalau waktunya habis
function batasWaktu(ms: number): Promise<never> {
  return new Promise((_resolve, reject) => {
    setTimeout(() => reject(new Error('Server terlalu lama menjawab')), ms);
  });
}

// ASYNC FUNCTION BUATAN SENDIRI: pakai yang selesai lebih dulu, data atau batas waktu
export async function muatCuaca(): Promise<CuacaHarian[]> {
  const cuaca = await Promise.race([ambilCuaca(), batasWaktu(BATAS_WAKTU_MS)]);
  return cuaca;
}
