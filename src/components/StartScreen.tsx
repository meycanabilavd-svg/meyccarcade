import React from 'react';
import { BookOpen, Play, Trophy, Check } from 'lucide-react';
import { MAJORS } from '../data/majorsAndItems';
import { ENDINGS } from '../data/endings';
import { DiscoveredEndingRecord, Major } from '../types/game';
import { CharacterIllustration } from './CharacterIllustration';

interface StartScreenProps {
  selectedMajor: Major;
  onSelectMajor: (major: Major) => void;
  onStartGame: () => void;
  onOpenEncyclopedia: () => void;
  discoveredEndings: Record<string, DiscoveredEndingRecord>;
  bestDay: number;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  selectedMajor,
  onSelectMajor,
  onStartGame,
  onOpenEncyclopedia,
  discoveredEndings,
  bestDay,
}) => {
  const unlockedCount = Object.keys(discoveredEndings).length;

  return (
    <div className="flex flex-col gap-4 pb-6">
      {/* Comic Hero Banner Card */}
      <div className="bg-white border-4 border-slate-900 rounded-2xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] overflow-hidden">
        <div className="bg-amber-300 comic-card-dots border-b-4 border-slate-900 p-4 pb-3 text-center relative">
          <div className="h-32 mx-auto max-w-[210px]">
            <CharacterIllustration id="mahasiswa_panik" className="w-full h-full" />
          </div>
          <h1 className="mt-1 font-display text-3xl sm:text-[34px] font-extrabold leading-none tracking-tight text-slate-900 text-balance">
            TERDAMPAR
          </h1>
          <p className="mt-1 font-display text-base font-extrabold text-rose-700 tracking-tight">
            Edisi Semester Akhir
          </p>
          <p className="mt-1.5 text-xs sm:text-sm font-bold text-slate-800 italic">
            “Laptop 15%, Boba Setengah, Skripsi Belum Kelar.”
          </p>
        </div>

        <div className="px-4 py-3 bg-white text-xs text-slate-700 space-y-1.5">
          <p className="font-semibold leading-relaxed text-slate-800">
            Bertahan hidup <strong className="text-slate-900">15 Hari (30 giliran Siang &amp; Malam)</strong> di pulau kosong sampai Tim SAR datang!
          </p>
          <p className="font-semibold text-rose-700 leading-relaxed">
            Aturan Penting: Jangan biarkan 1 pun indikator menyentuh <strong>0%</strong> atau <strong>100%</strong>!
          </p>
          {bestDay > 0 && (
            <div className="pt-1 flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Trophy className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>Rekor bertahan terbaik: Hari ke-{bestDay} dari 15</span>
            </div>
          )}
        </div>
      </div>

      {/* Starter Major Selector */}
      <section aria-labelledby="pilih-jurusan-heading" className="space-y-2.5">
        <div className="flex items-baseline justify-between px-1">
          <h2 id="pilih-jurusan-heading" className="font-display text-base font-extrabold text-slate-900">
            Pilih Jurusanmu
          </h2>
          <span className="text-xs font-bold text-slate-800">Status Awal</span>
        </div>

        <div className="space-y-2.5">
          {MAJORS.map((major) => {
            const isSelected = selectedMajor.id === major.id;
            return (
              <button
                key={major.id}
                type="button"
                onClick={() => onSelectMajor(major)}
                aria-pressed={isSelected}
                className={`w-full text-left border-4 border-slate-900 rounded-2xl p-3 transition-all duration-100 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 ${
                  isSelected
                    ? `${major.badgeColor} shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] -translate-y-0.5`
                    : 'bg-white hover:bg-slate-50 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-display text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
                      {major.name}
                    </div>
                    <p className="text-xs font-semibold text-slate-700 mt-0.5">
                      {major.tagline}
                    </p>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-lg border-3 border-slate-900 flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-slate-900 text-amber-300' : 'bg-white'
                    }`}
                  >
                    {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                  </div>
                </div>

                {/* Clean Tabular Stat Breakdown */}
                <div className="mt-2.5 pt-2 border-t-2 border-slate-900/15 grid grid-cols-4 gap-1 font-mono text-[11px] font-bold tabular-nums text-slate-900">
                  <div>
                    <span className="text-slate-600 block font-sans text-[10px]">Nyawa</span>
                    {major.stats.nyawa}%
                  </div>
                  <div>
                    <span className="text-slate-600 block font-sans text-[10px]">Waras</span>
                    {major.stats.kewarasan}%
                  </div>
                  <div>
                    <span className="text-slate-600 block font-sans text-[10px]">Baterai</span>
                    {major.stats.baterai}%
                  </div>
                  <div>
                    <span className="text-slate-600 block font-sans text-[10px]">Gengsi</span>
                    {major.stats.gengsi}%
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Primary Action Buttons */}
      <div className="flex flex-col gap-2.5 pt-1">
        <button
          type="button"
          onClick={onStartGame}
          className="w-full flex items-center justify-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-slate-900 font-display text-lg font-extrabold py-3.5 px-5 border-4 border-slate-900 rounded-2xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all duration-100 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 whitespace-nowrap"
        >
          <Play className="w-5 h-5 fill-slate-900 stroke-slate-900" />
          <span>Mulai Bertahan Hidup</span>
        </button>

        <button
          type="button"
          onClick={onOpenEncyclopedia}
          className="w-full flex items-center justify-center gap-2 bg-white hover:bg-amber-100 text-slate-900 font-display text-sm font-extrabold py-2.5 px-4 border-4 border-slate-900 rounded-2xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] active:translate-x-1 active:translate-y-1 active:shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] transition-all duration-100 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 whitespace-nowrap"
        >
          <BookOpen className="w-4 h-4 stroke-[2.5]" />
          <span>
            Ensiklopedia Nasib ({unlockedCount}/{ENDINGS.length})
          </span>
        </button>
      </div>
    </div>
  );
};
