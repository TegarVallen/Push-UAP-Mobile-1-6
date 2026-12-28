// INTERFACE: bentuk data asli yang dikirim server Open-Meteo
export interface ResponCuaca {
  daily: {
    time: string[]; // contoh: "2026-12-29"
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: number[];
  };
}

// INTERFACE: bentuk satu objek cuaca yang dipakai aplikasi
export interface CuacaHarian {
  hari: string; // contoh: "Sel, 29 Des"
  kode: number;
  suhuMin: number;
  suhuMaks: number;
  peluangHujan: number;
}

export type StatusMuat = 'memuat' | 'berhasil' | 'gagal';
