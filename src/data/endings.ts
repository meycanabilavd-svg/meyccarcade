import { Ending, StatKey, Stats } from '../types/game';

export const ENDINGS: Ending[] = [
  // 4 VICTORY ENDINGS
  {
    id: 'win_baterai',
    title: 'Sidang di Kapal SAR',
    subtitle: 'MENANG · Baterai Tertinggi',
    description:
      'Tim SAR menjemputmu tepat saat matahari terbit Hari ke-16. Bukannya istirahat, kamu langsung minta hotspot Wi-Fi kapal untuk mengirim revisi skripsi ke Dosbing!',
    category: 'win',
    illustration: 'tim_sar',
    accentBg: 'bg-cyan-300',
    triggerHint: 'Bertahan hingga Hari 15 Malam dengan Baterai Laptop sebagai status tertinggi.',
    statKey: 'baterai',
    triggerType: 'highest',
  },
  {
    id: 'win_gengsi',
    title: 'Influencer Pulau Kosong',
    subtitle: 'MENANG · Gengsi Tertinggi',
    description:
      'Kamu selamat dengan pose paripurna di depan kamera wartawan sambil menenteng gelas boba. Esoknya langsung diundang podcast dan dapat endorse minuman kekinian!',
    category: 'win',
    illustration: 'mahasiswa_panik',
    accentBg: 'bg-pink-300',
    triggerHint: 'Bertahan hingga Hari 15 Malam dengan Gengsi sebagai status tertinggi.',
    statKey: 'gengsi',
    triggerType: 'highest',
  },
  {
    id: 'win_nyawa',
    title: 'Raja Hutan Tropis',
    subtitle: 'MENANG · Nyawa Tertinggi',
    description:
      'Tim SAR terkejut melihatmu jauh lebih kekar, sehat, dan glowing dibanding sebelum hilang. Kamu pulang membawa oleh-oleh 3 ekor kepiting peliharaan.',
    category: 'win',
    illustration: 'kepiting_tropis',
    accentBg: 'bg-emerald-300',
    triggerHint: 'Bertahan hingga Hari 15 Malam dengan Nyawa sebagai status tertinggi.',
    statKey: 'nyawa',
    triggerType: 'highest',
  },
  {
    id: 'win_kewarasan',
    title: 'Suhu Ketenangan Jiwa',
    subtitle: 'MENANG · Kewarasan Tertinggi / Seimbang',
    description:
      'Kamu diselamatkan dalam kondisi super zen, tidak panik sedikit pun, bahkan memberi motivasi hidup dan tips anti-burnout ke kapten kapal SAR.',
    category: 'win',
    illustration: 'tim_sar',
    accentBg: 'bg-amber-300',
    triggerHint: 'Bertahan hingga Hari 15 Malam dengan Kewarasan tertinggi atau status seimbang.',
    statKey: 'kewarasan',
    triggerType: 'highest',
  },

  // 8 GAME OVER ENDINGS (0% & 100%)
  {
    id: 'go_nyawa_0',
    title: 'Tumbang Ala Anak Kos',
    subtitle: 'GAME OVER · Nyawa 0%',
    description:
      'Kamu pingsan karena kombinasi lapar, dehidrasi, dan belum makan nasi Padang selama berhari-hari. Seekor kepiting menarik sendalmu sebagai kenang-kenangan.',
    category: 'gameover',
    illustration: 'mahasiswa_panik',
    accentBg: 'bg-rose-300',
    triggerHint: 'Biarkan indikator Nyawa menyentuh 0%.',
    statKey: 'nyawa',
    triggerType: 'zero',
  },
  {
    id: 'go_nyawa_100',
    title: 'Terlalu Sehat untuk Pulang',
    subtitle: 'GAME OVER · Nyawa 100%',
    description:
      'Tubuhmu beradaptasi jadi manusia super tropis. Kamu memutuskan berenang pulang ke Jakarta tanpa pelampung dan malah nyasar ke Madagaskar.',
    category: 'gameover',
    illustration: 'kapal_botol',
    accentBg: 'bg-lime-300',
    triggerHint: 'Biarkan indikator Nyawa mencapai 100%.',
    statKey: 'nyawa',
    triggerType: 'max',
  },
  {
    id: 'go_kewarasan_0',
    title: 'Sahabat Terbaik Kelapa',
    subtitle: 'GAME OVER · Kewarasan 0%',
    description:
      'Kamu resmi menikahi sebutir kelapa bernama Bambang dan mengangkat seekor biawak jadi saksi. Ketika kapal lewat, kamu malah nyuruh mereka jangan ganggu resepsi.',
    category: 'gameover',
    illustration: 'dosbing_kelapa',
    accentBg: 'bg-violet-300',
    triggerHint: 'Biarkan indikator Kewarasan menyentuh 0%.',
    statKey: 'kewarasan',
    triggerType: 'zero',
  },
  {
    id: 'go_kewarasan_100',
    title: 'Tercerahkannya Terlalu Cepat',
    subtitle: 'GAME OVER · Kewarasan 100%',
    description:
      'Pikiranmu terlalu jernih hingga sadar betapa suramnya prospek kerja setelah lulus. Kamu memilih pensiun dini di pulau dan membuka kelas yoga buat burung camar.',
    category: 'gameover',
    illustration: 'burung_camar',
    accentBg: 'bg-indigo-300',
    triggerHint: 'Biarkan indikator Kewarasan mencapai 100%.',
    statKey: 'kewarasan',
    triggerType: 'max',
  },
  {
    id: 'go_baterai_0',
    title: 'Skripsi Hangus',
    subtitle: 'GAME OVER · Baterai 0%',
    description:
      'Laptop mati total sebelum sempat klik Save pada Skripsi_FINAL_REVISI_FIX_99.docx. Hidupmu kehilangan makna, kamu ikut tidur selamanya di pasir.',
    category: 'gameover',
    illustration: 'laptop_ngebul',
    accentBg: 'bg-slate-300',
    triggerHint: 'Biarkan Baterai Laptop menyentuh 0%.',
    statKey: 'baterai',
    triggerType: 'zero',
  },
  {
    id: 'go_baterai_100',
    title: 'Overcharge Meledak',
    subtitle: 'GAME OVER · Baterai 100%',
    description:
      'Baterai laptop tua nggak kuat nampung daya 100%, meledak bak petasan lebaran dan menghanguskan alismu beserta harapan wisuda tahun ini.',
    category: 'gameover',
    illustration: 'badai_tropis',
    accentBg: 'bg-orange-300',
    triggerHint: 'Cas Baterai Laptop sampai menyentuh 100%.',
    statKey: 'baterai',
    triggerType: 'max',
  },
  {
    id: 'go_gengsi_0',
    title: 'Hilang Harga Diri',
    subtitle: 'GAME OVER · Gengsi 0%',
    description:
      'Kamu sudah lupa cara pakai sendok dan mulai makan pasir sambil merangkak. Mahasiswa lain dan grup alumni kompak menolak mengakuimu.',
    category: 'gameover',
    illustration: 'monyet_lokal',
    accentBg: 'bg-yellow-300',
    triggerHint: 'Biarkan indikator Gengsi menyentuh 0%.',
    statKey: 'gengsi',
    triggerType: 'zero',
  },
  {
    id: 'go_gengsi_100',
    title: 'Terlalu Estetik untuk Diselamatkan',
    subtitle: 'GAME OVER · Gengsi 100%',
    description:
      'Tim SAR datang naik perahu karet kusam. Kamu menolak ikut karena warnanya nggak cocok sama outfit almamatermu dan minta dijemput pakai yacht.',
    category: 'gameover',
    illustration: 'koper_skincare',
    accentBg: 'bg-fuchsia-300',
    triggerHint: 'Biarkan indikator Gengsi mencapai 100%.',
    statKey: 'gengsi',
    triggerType: 'max',
  },
];

export function checkGameOverEnding(stats: Stats): Ending | null {
  const order: StatKey[] = ['nyawa', 'baterai', 'kewarasan', 'gengsi'];

  for (const key of order) {
    if (stats[key] <= 0) {
      return ENDINGS.find((e) => e.statKey === key && e.triggerType === 'zero') ?? null;
    }
  }
  for (const key of order) {
    if (stats[key] >= 100) {
      return ENDINGS.find((e) => e.statKey === key && e.triggerType === 'max') ?? null;
    }
  }
  return null;
}

export function resolveVictoryEnding(stats: Stats): Ending {
  const entries: Array<[StatKey, number]> = [
    ['baterai', stats.baterai],
    ['gengsi', stats.gengsi],
    ['nyawa', stats.nyawa],
    ['kewarasan', stats.kewarasan],
  ];

  const maxVal = Math.max(...entries.map(([, val]) => val));
  const winners = entries.filter(([, val]) => val === maxVal).map(([k]) => k);

  // If balanced (tie) or kewarasan is highest, award Suhu Ketenangan Jiwa
  if (winners.length > 1 || winners[0] === 'kewarasan') {
    return ENDINGS.find((e) => e.id === 'win_kewarasan')!;
  }

  const winningKey = winners[0];
  return (
    ENDINGS.find((e) => e.category === 'win' && e.statKey === winningKey) ??
    ENDINGS.find((e) => e.id === 'win_kewarasan')!
  );
}
