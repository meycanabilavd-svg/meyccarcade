import { EmergencyItem, Major } from '../types/game';

export const MAJORS: Major[] = [
  {
    id: 'it',
    name: 'Anak IT / Teknik',
    tagline: 'Bawa kabel rakitan & kopi saset di saku',
    perk: 'Baterai awal 25% (lebih awet!)',
    badgeColor: 'bg-cyan-300',
    stats: {
      nyawa: 50,
      kewarasan: 45,
      baterai: 25,
      gengsi: 40,
    },
  },
  {
    id: 'dkv',
    name: 'Anak DKV / Komunikasi',
    tagline: 'Boleh terdampar, feed & outfit wajib estetik',
    perk: 'Gengsi awal 65% (aura bintang)',
    badgeColor: 'bg-pink-300',
    stats: {
      nyawa: 45,
      kewarasan: 50,
      baterai: 15,
      gengsi: 65,
    },
  },
  {
    id: 'manajemen',
    name: 'Anak Manajemen / SosHuman',
    tagline: 'Jago public speaking & menyangkal kenyataan',
    perk: 'Kewarasan awal 65% (mental baja)',
    badgeColor: 'bg-amber-300',
    stats: {
      nyawa: 55,
      kewarasan: 65,
      baterai: 15,
      gengsi: 50,
    },
  },
];

export const EMERGENCY_ITEMS: EmergencyItem[] = [
  {
    id: 'boba',
    name: 'Sedot Sisa Boba',
    shortName: 'Sisa Boba',
    description: '+25 Nyawa, +20 Waras, -10 Gengsi',
    reaction: 'Slurp! Mutiara bobanya udah agak berpasir tapi manisnya bikin semangat hidup balik lagi!',
    effects: {
      nyawa: 25,
      kewarasan: 20,
      gengsi: -10,
    },
    bgColor: 'bg-amber-200',
  },
  {
    id: 'almamater',
    name: 'Kibarkan Almamater',
    shortName: 'Almamater',
    description: '+25 Gengsi, +15 Nyawa, -10 Waras',
    reaction: 'HIDUP MAHASISWA! Kamu teriak yel-yel kampus ke arah laut. Badan hangat, tapi ikan-ikan menjauh.',
    effects: {
      gengsi: 25,
      nyawa: 15,
      kewarasan: -10,
    },
    bgColor: 'bg-rose-200',
  },
  {
    id: 'powerbank',
    name: 'Powerbank Rakitan',
    shortName: 'Powerbank',
    description: '+25 Baterai, -15 Gengsi, -10 Waras',
    reaction: 'Powerbank Hello Kitty retak di dasar tas menyala! Agak bau gosong tapi Skripsi_FINAL_99 aman!',
    effects: {
      baterai: 25,
      gengsi: -15,
      kewarasan: -10,
    },
    bgColor: 'bg-cyan-200',
  },
];
