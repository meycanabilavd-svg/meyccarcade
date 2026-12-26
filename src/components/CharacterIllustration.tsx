import React from 'react';
import { CharacterIllustrationId } from '../types/game';

interface CharacterIllustrationProps {
  id: CharacterIllustrationId;
  className?: string;
}

export const CharacterIllustration: React.FC<CharacterIllustrationProps> = ({
  id,
  className = 'w-full h-full',
}) => {
  switch (id) {
    case 'mahasiswa_panik':
      return (
        <svg viewBox="0 0 240 170" className={className} fill="none" role="img" aria-label="Mahasiswa Panik bawa laptop dan boba">
          {/* Comic Sunburst Background */}
          <circle cx="120" cy="88" r="72" fill="#FEF08A" stroke="#0F172A" strokeWidth="3.5" strokeDasharray="8 6" />
          {/* Sweat Drops */}
          <path d="M52 52 C48 60 56 64 56 58 C56 54 52 52 52 52Z" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M188 46 C184 54 192 58 192 52 C192 48 188 46 188 46Z" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.5" />
          {/* Almamater Jacket Shoulders */}
          <path d="M62 162 C64 126 84 114 120 114 C156 114 176 126 178 162 Z" fill="#1D4ED8" stroke="#0F172A" strokeWidth="4" strokeLinejoin="round" />
          {/* White Inner Tee */}
          <path d="M104 116 L120 144 L136 116 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Campus Emblem on Jacket */}
          <circle cx="147" cy="136" r="8" fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" />
          {/* Messy Hair */}
          <path d="M78 68 C74 42 94 26 120 26 C148 26 168 42 162 68 L168 60 L156 50 L146 38 L120 35 L96 40 L84 52 Z" fill="#0F172A" />
          {/* Head */}
          <ellipse cx="120" cy="76" rx="36" ry="38" fill="#FDBA74" stroke="#0F172A" strokeWidth="4" />
          {/* Hair Bangs */}
          <path d="M84 68 C90 42 112 36 122 36 C142 36 154 48 156 68 C148 56 136 52 126 56 C116 48 98 52 84 68 Z" fill="#0F172A" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* Crooked Glasses */}
          <g transform="rotate(-6 120 75)">
            <rect x="90" y="64" width="25" height="20" rx="5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
            <rect x="125" y="64" width="25" height="20" rx="5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
            <line x1="115" y1="73" x2="125" y2="73" stroke="#0F172A" strokeWidth="3.5" />
            {/* Wide Panicked Eyes */}
            <circle cx="102" cy="74" r="3.5" fill="#0F172A" />
            <circle cx="137" cy="74" r="3.5" fill="#0F172A" />
          </g>
          {/* Screaming Mouth */}
          <ellipse cx="120" cy="98" rx="11" ry="8" fill="#EF4444" stroke="#0F172A" strokeWidth="3.5" />
          <path d="M113 94 L127 94" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          {/* Left Hand Holding Low-Batt Laptop */}
          <g transform="translate(22 104) rotate(-10)">
            <rect x="0" y="0" width="54" height="38" rx="5" fill="#CBD5E1" stroke="#0F172A" strokeWidth="3.5" />
            <rect x="5" y="5" width="44" height="28" rx="2" fill="#0F172A" />
            <rect x="13" y="13" width="24" height="12" rx="2" fill="#1E293B" stroke="#EF4444" strokeWidth="2" />
            <rect x="15" y="15" width="5" height="8" fill="#EF4444" />
            <rect x="37" y="16" width="3" height="6" fill="#EF4444" />
          </g>
          {/* Right Hand Holding Half Boba */}
          <g transform="translate(174 98) rotate(12)">
            <path d="M4 10 L32 10 L28 46 L8 46 Z" fill="#FFFBEB" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M7 26 L29 26 L28 46 L8 46 Z" fill="#D97706" />
            <circle cx="13" cy="40" r="3" fill="#0F172A" />
            <circle cx="19" cy="41" r="3" fill="#0F172A" />
            <circle cx="24" cy="39" r="3" fill="#0F172A" />
            <rect x="15" y="-6" width="6" height="22" rx="2" fill="#EC4899" stroke="#0F172A" strokeWidth="2.5" />
            <path d="M2 10 L34 10" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'monyet_lokal':
      return (
        <svg viewBox="0 0 240 170" className={className} fill="none" role="img" aria-label="Monyet Lokal pakai jaket almamater dan kacamata hitam">
          {/* Tropical Palm Leaves */}
          <path d="M22 140 Q48 80 18 30 Q62 56 76 112" fill="#22C55E" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M218 140 Q192 80 222 30 Q178 56 164 112" fill="#22C55E" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Oversized Almamater Jacket */}
          <path d="M58 164 C62 122 84 112 120 112 C156 112 178 122 182 164 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="4" strokeLinejoin="round" />
          <path d="M102 114 L120 148 L138 114 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="3.5" />
          <text x="142" y="142" fontSize="11" fontWeight="900" fill="#0F172A" fontFamily="sans-serif">BEM</text>
          {/* Monkey Ears */}
          <circle cx="76" cy="74" r="16" fill="#92400E" stroke="#0F172A" strokeWidth="4" />
          <circle cx="76" cy="74" r="8" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="164" cy="74" r="16" fill="#92400E" stroke="#0F172A" strokeWidth="4" />
          <circle cx="164" cy="74" r="8" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.5" />
          {/* Monkey Head */}
          <ellipse cx="120" cy="74" rx="40" ry="38" fill="#92400E" stroke="#0F172A" strokeWidth="4" />
          {/* Hair Tuft */}
          <path d="M110 38 C114 22 126 20 132 36 C138 26 144 30 140 42" fill="#92400E" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Monkey Face Mask */}
          <ellipse cx="120" cy="86" rx="30" ry="24" fill="#FDE68A" stroke="#0F172A" strokeWidth="3" />
          {/* Cool Sunglasses */}
          <path d="M84 64 L156 64 L152 82 C150 86 130 86 125 80 L120 74 L115 80 C110 86 90 86 88 82 Z" fill="#0F172A" stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
          <line x1="93" y1="69" x2="104" y2="78" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <line x1="132" y1="69" x2="143" y2="78" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          {/* Smug Grin */}
          <path d="M104 94 Q120 105 138 92" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          {/* Banana Microphone */}
          <g transform="translate(174 88) rotate(20)">
            <path d="M0 36 C12 28 20 12 16 0 C26 10 24 32 8 44 Z" fill="#FDE047" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'kepiting_tropis':
      return (
        <svg viewBox="0 0 240 170" className={className} fill="none" role="img" aria-label="Kepiting Tropis dengan percikan listrik dan kabel charger">
          {/* Sand Mound */}
          <ellipse cx="120" cy="146" rx="92" ry="18" fill="#FDE047" stroke="#0F172A" strokeWidth="3.5" />
          {/* Electric Sparks */}
          <path d="M44 42 L58 30 L52 48 L66 44 L48 64 L54 50 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M192 38 L178 28 L184 46 L170 42 L188 62 L182 48 Z" fill="#38BDF8" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Crab Legs */}
          <path d="M74 114 L46 124 L38 140" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M78 124 L54 136 L48 148" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M166 114 L194 124 L202 140" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M162 124 L186 136 L192 148" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Left Claw Holding USB Cable */}
          <path d="M78 96 C54 88 48 66 56 54 C62 64 72 64 74 52 C86 64 82 84 78 96 Z" fill="#EF4444" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M56 54 Q40 80 28 70" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          {/* Right Claw Holding Pencil */}
          <path d="M162 96 C186 88 192 66 184 54 C178 64 168 64 166 52 C154 64 158 84 162 96 Z" fill="#EF4444" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          <g transform="translate(174 34) rotate(32)">
            <rect x="0" y="0" width="9" height="44" fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" />
            <polygon points="0,44 9,44 4.5,54" fill="#FDBA74" stroke="#0F172A" strokeWidth="2.5" />
          </g>
          {/* Eye Stalks */}
          <line x1="100" y1="84" x2="94" y2="58" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="140" y1="84" x2="146" y2="58" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="94" cy="54" r="11" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
          <circle cx="146" cy="54" r="11" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
          <circle cx="96" cy="54" r="4.5" fill="#0F172A" />
          <circle cx="144" cy="54" r="4.5" fill="#0F172A" />
          {/* Crab Shell */}
          <ellipse cx="120" cy="108" rx="52" ry="34" fill="#EF4444" stroke="#0F172A" strokeWidth="4" />
          <ellipse cx="120" cy="102" rx="34" ry="18" fill="#FB7185" opacity="0.5" />
          {/* Mischievous Smile */}
          <path d="M98 112 Q120 126 142 112" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'dosbing_kelapa':
      return (
        <svg viewBox="0 0 240 170" className={className} fill="none" role="img" aria-label="Halusinasi Dosen Pembimbing berwajah kelapa">
          {/* Dramatic Hallucination Aura */}
          <circle cx="120" cy="88" r="70" fill="#DDD6FE" stroke="#0F172A" strokeWidth="3" strokeDasharray="10 6" />
          {/* Red Pen Stamp */}
          <g transform="translate(160 22) rotate(12)">
            <rect x="0" y="0" width="66" height="24" rx="5" fill="#EF4444" stroke="#0F172A" strokeWidth="3" />
            <text x="8" y="16" fontSize="11" fontWeight="900" fill="#FFFFFF" fontFamily="sans-serif">REVISI!!</text>
          </g>
          {/* Coconut Leaf Crown */}
          <path d="M120 34 C104 16 84 22 76 34 C94 34 108 38 120 38 C132 38 146 34 164 34 C156 22 136 16 120 34 Z" fill="#22C55E" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Coconut Body */}
          <circle cx="120" cy="92" r="52" fill="#78350F" stroke="#0F172A" strokeWidth="4.5" />
          <path d="M88 64 C96 54 110 48 122 48" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
          {/* Stern Eyebrows */}
          <line x1="88" y1="68" x2="112" y2="76" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
          <line x1="152" y1="68" x2="128" y2="76" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
          {/* Thick Lecturer Glasses */}
          <rect x="85" y="76" width="29" height="22" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
          <rect x="126" y="76" width="29" height="22" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
          <line x1="114" y1="86" x2="126" y2="86" stroke="#0F172A" strokeWidth="4" />
          <circle cx="100" cy="87" r="4" fill="#0F172A" />
          <circle cx="140" cy="87" r="4" fill="#0F172A" />
          {/* Stern Mustache */}
          <path d="M92 114 C102 102 114 104 120 110 C126 104 138 102 148 114 C136 118 126 116 120 113 C114 116 104 118 92 114 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Frown */}
          <path d="M106 125 Q120 118 134 125" stroke="#FEF08A" strokeWidth="3.5" strokeLinecap="round" />
          {/* Floating Red Pen */}
          <g transform="translate(26 98) rotate(-32)">
            <rect x="0" y="0" width="48" height="10" rx="3" fill="#EF4444" stroke="#0F172A" strokeWidth="3" />
            <polygon points="48,0 58,5 48,10" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.5" />
          </g>
        </svg>
      );

    case 'laptop_ngebul':
      return (
        <svg viewBox="0 0 240 170" className={className} fill="none" role="img" aria-label="Laptop ngebul layar low battery">
          {/* Smoke Clouds */}
          <circle cx="84" cy="40" r="16" fill="#E2E8F0" stroke="#0F172A" strokeWidth="3" />
          <circle cx="104" cy="30" r="20" fill="#F1F5F9" stroke="#0F172A" strokeWidth="3" />
          <circle cx="132" cy="34" r="18" fill="#E2E8F0" stroke="#0F172A" strokeWidth="3" />
          <circle cx="154" cy="44" r="14" fill="#F1F5F9" stroke="#0F172A" strokeWidth="3" />
          {/* Laptop Screen Lid */}
          <rect x="48" y="48" width="144" height="86" rx="10" fill="#475569" stroke="#0F172A" strokeWidth="4" />
          <rect x="58" y="58" width="124" height="66" rx="4" fill="#1D4ED8" stroke="#0F172A" strokeWidth="3" />
          {/* Warning Battery & BSOD Text */}
          <rect x="94" y="72" width="48" height="24" rx="4" fill="#0F172A" stroke="#FACC15" strokeWidth="3" />
          <rect x="142" y="79" width="6" height="10" rx="1" fill="#FACC15" />
          <rect x="99" y="77" width="10" height="14" fill="#EF4444" />
          <text x="66" y="114" fontSize="10" fontWeight="800" fill="#FFFFFF" fontFamily="monospace">Skripsi_FINAL_99</text>
          {/* Sparks */}
          <path d="M188 76 L204 66 L196 84 L212 86 L192 98" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Laptop Base */}
          <path d="M30 134 L210 134 L222 154 L18 154 Z" fill="#94A3B8" stroke="#0F172A" strokeWidth="4" strokeLinejoin="round" />
          <rect x="96" y="140" width="48" height="8" rx="3" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2.5" />
        </svg>
      );

    case 'boba_mistis':
      return (
        <svg viewBox="0 0 240 170" className={className} fill="none" role="img" aria-label="Gelas Boba Mistis bersinar">
          {/* Comic Rays */}
          <path d="M120 12 L120 26 M52 38 L66 48 M188 38 L174 48 M34 94 L52 94 M206 94 L188 94" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
          {/* Big Fat Straw */}
          <rect x="112" y="16" width="16" height="44" rx="4" fill="#EC4899" stroke="#0F172A" strokeWidth="3.5" transform="rotate(8 120 36)" />
          {/* Dome Lid */}
          <path d="M74 60 C74 36 166 36 166 60 Z" fill="#E0F2FE" stroke="#0F172A" strokeWidth="4" />
          {/* Cup Body */}
          <path d="M74 60 L166 60 L152 152 L88 152 Z" fill="#FFFBEB" stroke="#0F172A" strokeWidth="4" strokeLinejoin="round" />
          {/* Half Milk Tea Liquid */}
          <path d="M81 104 Q100 96 120 104 T159 104 L152 152 L88 152 Z" fill="#D97706" stroke="#0F172A" strokeWidth="3" />
          {/* Boba Pearls */}
          <circle cx="100" cy="140" r="6.5" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <circle cx="115" cy="143" r="6.5" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <circle cx="131" cy="141" r="6.5" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <circle cx="143" cy="138" r="6" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <circle cx="108" cy="129" r="6" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <circle cx="124" cy="130" r="6" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          {/* Cute Label */}
          <rect x="92" y="74" width="56" height="22" rx="6" fill="#FDE047" stroke="#0F172A" strokeWidth="3" />
          <text x="102" y="89" fontSize="11" fontWeight="900" fill="#0F172A" fontFamily="sans-serif">50% ICE</text>
          {/* Little Red Ant Carrying a Pearl */}
          <g transform="translate(174 134)">
            <circle cx="8" cy="14" r="5" fill="#DC2626" stroke="#0F172A" strokeWidth="2.5" />
            <circle cx="17" cy="14" r="4" fill="#DC2626" stroke="#0F172A" strokeWidth="2.5" />
            <circle cx="24" cy="13" r="4" fill="#DC2626" stroke="#0F172A" strokeWidth="2.5" />
            <circle cx="16" cy="3" r="6" fill="#0F172A" />
          </g>
        </svg>
      );

    case 'badai_tropis':
      return (
        <svg viewBox="0 0 240 170" className={className} fill="none" role="img" aria-label="Badai Tropis dengan petir dan pohon kelapa">
          {/* Rain Streaks */}
          <line x1="48" y1="88" x2="36" y2="112" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="78" y1="96" x2="66" y2="120" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="168" y1="92" x2="156" y2="116" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="198" y1="86" x2="186" y2="110" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
          {/* Angry Storm Cloud */}
          <path d="M58 84 C40 84 36 60 52 52 C56 32 82 24 102 34 C116 20 148 22 158 40 C178 38 194 54 188 72 C194 82 184 90 170 90 L62 90 Z" fill="#334155" stroke="#0F172A" strokeWidth="4" strokeLinejoin="round" />
          {/* Angry Cloud Eyes */}
          <path d="M90 54 L106 60 M150 54 L134 60" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
          <circle cx="98" cy="64" r="3.5" fill="#FFFFFF" />
          <circle cx="142" cy="64" r="3.5" fill="#FFFFFF" />
          {/* Big Cartoon Lightning Bolt */}
          <polygon points="122,86 102,120 120,120 108,156 146,112 126,112 138,86" fill="#FACC15" stroke="#0F172A" strokeWidth="4" strokeLinejoin="round" />
          {/* Bending Palm Tree */}
          <path d="M44 156 Q48 128 68 118" stroke="#92400E" strokeWidth="8" strokeLinecap="round" />
          <path d="M68 118 Q50 108 38 118 M68 118 Q64 100 80 104 M68 118 Q84 114 86 128" stroke="#22C55E" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'kapal_botol':
      return (
        <svg viewBox="0 0 240 170" className={className} fill="none" role="img" aria-label="Kapal di kejauhan dan botol pesan di ombak">
          {/* Horizon Sun */}
          <circle cx="176" cy="48" r="24" fill="#FDE047" stroke="#0F172A" strokeWidth="3.5" />
          {/* Distant Cargo Ship */}
          <g transform="translate(46 42)">
            <rect x="44" y="6" width="14" height="22" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
            <rect x="47" y="11" width="8" height="6" fill="#38BDF8" stroke="#0F172A" strokeWidth="2" />
            <rect x="14" y="16" width="16" height="12" fill="#F97316" stroke="#0F172A" strokeWidth="3" />
            <rect x="30" y="16" width="14" height="12" fill="#22C55E" stroke="#0F172A" strokeWidth="3" />
            <path d="M4 28 L74 28 L66 44 L12 44 Z" fill="#EF4444" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          </g>
          {/* Ocean Waves Back */}
          <path d="M0 98 Q30 86 60 98 T120 98 T180 98 T240 98 L240 170 L0 170 Z" fill="#0284C7" stroke="#0F172A" strokeWidth="3.5" />
          {/* Floating Message Bottle */}
          <g transform="translate(116 94) rotate(-24)">
            <rect x="0" y="10" width="54" height="26" rx="10" fill="#BAE6FD" stroke="#0F172A" strokeWidth="3.5" />
            <rect x="52" y="17" width="16" height="12" rx="3" fill="#BAE6FD" stroke="#0F172A" strokeWidth="3.5" />
            <rect x="65" y="18" width="8" height="10" rx="2" fill="#B45309" stroke="#0F172A" strokeWidth="3" />
            {/* Rolled Paper Inside */}
            <rect x="10" y="17" width="32" height="12" rx="3" fill="#FEF3C7" stroke="#0F172A" strokeWidth="2.5" />
            <line x1="16" y1="22" x2="36" y2="22" stroke="#EF4444" strokeWidth="2" />
          </g>
          {/* Ocean Waves Front */}
          <path d="M0 132 Q30 118 60 132 T120 132 T180 132 T240 132 L240 170 L0 170 Z" fill="#38BDF8" stroke="#0F172A" strokeWidth="3.5" />
        </svg>
      );

    case 'hantu_notif':
      return (
        <svg viewBox="0 0 240 170" className={className} fill="none" role="img" aria-label="Hantu notifikasi WhatsApp dan tagihan">
          {/* Spooky Rings */}
          <circle cx="120" cy="86" r="66" stroke="#F43F5E" strokeWidth="3" strokeDasharray="6 6" />
          {/* Floating Phone Ghost */}
          <path d="M84 44 C84 26 156 26 156 44 L156 138 L142 126 L130 140 L120 126 L110 140 L98 126 L84 138 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" strokeLinejoin="round" />
          {/* Ghost Face */}
          <circle cx="106" cy="74" r="6.5" fill="#0F172A" />
          <circle cx="134" cy="74" r="6.5" fill="#0F172A" />
          <ellipse cx="120" cy="96" rx="10" ry="12" fill="#0F172A" />
          {/* Red Notification Bubble 99+ */}
          <g transform="translate(140 18)">
            <rect x="0" y="0" width="54" height="30" rx="12" fill="#EF4444" stroke="#0F172A" strokeWidth="3.5" />
            <text x="11" y="20" fontSize="14" fontWeight="900" fill="#FFFFFF" fontFamily="sans-serif">99+</text>
          </g>
          {/* Chat Bubble "Kapan Lulus?" */}
          <g transform="translate(18 42)">
            <rect x="0" y="0" width="76" height="30" rx="8" fill="#4ADE80" stroke="#0F172A" strokeWidth="3" />
            <text x="7" y="19" fontSize="9.5" fontWeight="900" fill="#0F172A" fontFamily="sans-serif">Kapan lulus?</text>
          </g>
          {/* Paylater Tag */}
          <g transform="translate(148 112)">
            <rect x="0" y="0" width="74" height="28" rx="8" fill="#FDE047" stroke="#0F172A" strokeWidth="3" />
            <text x="8" y="18" fontSize="9.5" fontWeight="900" fill="#0F172A" fontFamily="sans-serif">JATUH TEMPO</text>
          </g>
        </svg>
      );

    case 'tim_sar':
      return (
        <svg viewBox="0 0 240 170" className={className} fill="none" role="img" aria-label="Helikopter dan Tim Penyelamat SAR">
          {/* Spotlight Beam */}
          <polygon points="108,108 54,164 164,164" fill="#FEF08A" opacity="0.65" />
          {/* Rotor Blades */}
          <line x1="42" y1="34" x2="188" y2="34" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
          <line x1="115" y1="34" x2="115" y2="52" stroke="#0F172A" strokeWidth="6" />
          {/* Tail Boom */}
          <path d="M150 68 L206 58 L212 72 L150 86 Z" fill="#F97316" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="208" cy="62" r="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
          <line x1="198" y1="62" x2="218" y2="62" stroke="#0F172A" strokeWidth="3" />
          {/* Helicopter Body */}
          <path d="M58 84 C58 56 84 48 118 48 C146 48 164 60 164 84 C164 102 146 110 116 110 L76 110 C64 110 58 98 58 84 Z" fill="#F97316" stroke="#0F172A" strokeWidth="4" />
          {/* White SAR Stripe */}
          <rect x="64" y="84" width="96" height="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          {/* Cockpit Window */}
          <path d="M64 82 C66 64 82 56 102 56 L102 82 Z" fill="#38BDF8" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          {/* SAR Label */}
          <text x="112" y="77" fontSize="15" fontWeight="900" fill="#FFFFFF" stroke="#0F172A" strokeWidth="0.8" fontFamily="sans-serif">SAR</text>
          {/* Landing Skids */}
          <line x1="82" y1="110" x2="78" y2="124" stroke="#0F172A" strokeWidth="4" />
          <line x1="138" y1="110" x2="142" y2="124" stroke="#0F172A" strokeWidth="4" />
          <path d="M62 124 L158 124" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
          {/* Rescue Ladder */}
          <line x1="110" y1="110" x2="110" y2="156" stroke="#0F172A" strokeWidth="3" />
          <line x1="126" y1="110" x2="126" y2="156" stroke="#0F172A" strokeWidth="3" />
          <line x1="110" y1="134" x2="126" y2="134" stroke="#0F172A" strokeWidth="3" />
          <line x1="110" y1="146" x2="126" y2="146" stroke="#0F172A" strokeWidth="3" />
        </svg>
      );

    case 'koper_skincare':
      return (
        <svg viewBox="0 0 240 170" className={className} fill="none" role="img" aria-label="Koper turis terdampar penuh skincare dan harta karun">
          {/* Sand Base */}
          <ellipse cx="120" cy="148" rx="90" ry="14" fill="#FDE68A" stroke="#0F172A" strokeWidth="3.5" />
          {/* Suitcase Handle */}
          <path d="M98 48 L98 34 C98 28 142 28 142 34 L142 48" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
          {/* Suitcase Body */}
          <rect x="52" y="48" width="136" height="92" rx="14" fill="#F472B6" stroke="#0F172A" strokeWidth="4" />
          {/* Stripes */}
          <rect x="74" y="48" width="14" height="92" fill="#FDE047" stroke="#0F172A" strokeWidth="3" />
          <rect x="152" y="48" width="14" height="92" fill="#FDE047" stroke="#0F172A" strokeWidth="3" />
          {/* Travel Stickers */}
          <rect x="100" y="72" width="40" height="24" rx="5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" transform="rotate(-6 120 84)" />
          <text x="106" y="88" fontSize="10" fontWeight="900" fill="#0F172A" fontFamily="sans-serif">SPF50+</text>
          {/* Popping Sunscreen Bottle */}
          <g transform="translate(158 24) rotate(16)">
            <rect x="0" y="8" width="24" height="36" rx="6" fill="#38BDF8" stroke="#0F172A" strokeWidth="3" />
            <rect x="6" y="0" width="12" height="10" rx="2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          </g>
          {/* Instant Noodle Packet */}
          <g transform="translate(26 30) rotate(-18)">
            <rect x="0" y="0" width="38" height="28" rx="4" fill="#EF4444" stroke="#0F172A" strokeWidth="3" />
            <text x="7" y="18" fontSize="9.5" fontWeight="900" fill="#FEF08A" fontFamily="sans-serif">MIE</text>
          </g>
        </svg>
      );

    case 'burung_camar':
      return (
        <svg viewBox="0 0 240 170" className={className} fill="none" role="img" aria-label="Burung Camar kritis dan batu karang">
          {/* Rock Perch */}
          <path d="M56 154 L78 122 L168 122 L190 154 Z" fill="#94A3B8" stroke="#0F172A" strokeWidth="4" strokeLinejoin="round" />
          {/* Legs */}
          <line x1="108" y1="106" x2="104" y2="124" stroke="#F97316" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="130" y1="106" x2="134" y2="124" stroke="#F97316" strokeWidth="4.5" strokeLinecap="round" />
          {/* Seagull Body */}
          <path d="M74 88 C74 58 106 42 136 52 C158 58 172 78 164 98 C156 112 126 114 98 110 C82 108 74 100 74 88 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
          {/* Wing */}
          <path d="M104 78 C124 72 152 78 166 96 C144 104 118 102 104 78 Z" fill="#CBD5E1" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Head */}
          <circle cx="96" cy="58" r="22" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
          {/* Judgmental Eye */}
          <circle cx="88" cy="56" r="5" fill="#0F172A" />
          <line x1="80" y1="48" x2="98" y2="52" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          {/* Sharp Beak */}
          <polygon points="75,56 46,64 76,68" fill="#FACC15" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Speech Bubble */}
          <g transform="translate(132 18)">
            <rect x="0" y="0" width="84" height="30" rx="10" fill="#FEF08A" stroke="#0F172A" strokeWidth="3" />
            <text x="10" y="19" fontSize="11" fontWeight="900" fill="#0F172A" fontFamily="sans-serif">KWAAAK?!</text>
          </g>
        </svg>
      );

    default:
      return null;
  }
};
