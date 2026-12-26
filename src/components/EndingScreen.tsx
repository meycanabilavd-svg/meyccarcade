import React from 'react';
import { BookOpen, RotateCcw, Sparkles, Skull, Trophy, Users } from 'lucide-react';
import { DiscoveredEndingRecord, Ending, Major, Stats } from '../types/game';
import { ENDINGS } from '../data/endings';
import { CharacterIllustration } from './CharacterIllustration';
import { ConfettiOverlay } from './ConfettiOverlay';

interface EndingScreenProps {
  ending: Ending;
  isNewEnding: boolean;
  daysSurvived: number;
  major: Major;
  finalStats: Stats;
  discoveredEndings: Record<string, DiscoveredEndingRecord>;
  onPlayAgain: () => void;
  onChangeMajor: () => void;
  onOpenEncyclopedia: () => void;
}

export const EndingScreen: React.FC<EndingScreenProps> = ({
  ending,
  isNewEnding,
  daysSurvived,
  major,
  finalStats,
  discoveredEndings,
  onPlayAgain,
  onChangeMajor,
  onOpenEncyclopedia,
}) => {
  const isWin = ending.category === 'win';
  const unlockedCount = Object.keys(discoveredEndings).length;

  return (
    <div className="flex flex-col gap-4 pb-6 animate-card-pop-in">
      {isWin && <ConfettiOverlay />}

      {/* Ending Comic Card */}
      <div className="bg-white border-4 border-slate-900 rounded-2xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] overflow-hidden">
        {/* Top Status Ribbon */}
        <div
          className={`px-4 py-2.5 border-b-4 border-slate-900 flex items-center justify-between ${
            isWin ? 'bg-emerald-400 text-slate-900' : 'bg-rose-500 text-white'
          }`}
        >
          <div className="flex items-center gap-2 font-display text-sm font-extrabold tracking-wide">
            {isWin ? <Trophy className="w-4 h-4 stroke-[2.5]" /> : <Skull className="w-4 h-4 stroke-[2.5]" />}
            <span>{isWin ? 'SELAMAT! TIM SAR TIBA' : 'GAME OVER'}</span>
          </div>
          {isNewEnding && (
            <span className="inline-flex items-center gap-1 bg-amber-300 text-slate-900 border-2 border-slate-900 rounded-md px-2 py-0.5 font-mono text-[10px] font-extrabold">
              <Sparkles className="w-3 h-3" />
              ENDING BARU!
            </span>
          )}
        </div>

        {/* Artwork */}
        <div
          className={`${ending.accentBg} comic-card-dots h-44 border-b-4 border-slate-900 flex items-center justify-center p-3`}
        >
          <CharacterIllustration id={ending.illustration} className="w-full h-full max-w-[230px]" />
        </div>

        {/* Ending Narrative */}
        <div className="p-4 text-center space-y-2">
          <p className="font-mono text-xs font-bold text-slate-600">
            {ending.subtitle}
          </p>
          <h2 className="font-display text-2xl font-extrabold text-slate-900 leading-tight text-balance">
            {ending.title}
          </h2>
          <p className="text-sm font-semibold text-slate-800 leading-relaxed pt-1">
            {ending.description}
          </p>
        </div>

        {/* Run Summary */}
        <div className="bg-slate-50 border-t-4 border-slate-900 px-4 py-3 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span>Jurusan: {major.name}</span>
            <span className="font-mono tabular-nums text-slate-900">
              Bertahan: Hari {daysSurvived}/15
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5 font-mono text-xs font-extrabold tabular-nums">
            <div className="bg-white border-2 border-slate-900 rounded-lg py-1.5 px-1 text-center">
              <span className="block font-sans text-[10px] font-bold text-slate-500">Nyawa</span>
              <span className={finalStats.nyawa <= 0 || finalStats.nyawa >= 100 ? 'text-rose-600' : 'text-slate-900'}>
                {finalStats.nyawa}%
              </span>
            </div>
            <div className="bg-white border-2 border-slate-900 rounded-lg py-1.5 px-1 text-center">
              <span className="block font-sans text-[10px] font-bold text-slate-500">Waras</span>
              <span className={finalStats.kewarasan <= 0 || finalStats.kewarasan >= 100 ? 'text-rose-600' : 'text-slate-900'}>
                {finalStats.kewarasan}%
              </span>
            </div>
            <div className="bg-white border-2 border-slate-900 rounded-lg py-1.5 px-1 text-center">
              <span className="block font-sans text-[10px] font-bold text-slate-500">Baterai</span>
              <span className={finalStats.baterai <= 0 || finalStats.baterai >= 100 ? 'text-rose-600' : 'text-slate-900'}>
                {finalStats.baterai}%
              </span>
            </div>
            <div className="bg-white border-2 border-slate-900 rounded-lg py-1.5 px-1 text-center">
              <span className="block font-sans text-[10px] font-bold text-slate-500">Gengsi</span>
              <span className={finalStats.gengsi <= 0 || finalStats.gengsi >= 100 ? 'text-rose-600' : 'text-slate-900'}>
                {finalStats.gengsi}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          onClick={onPlayAgain}
          className="w-full flex items-center justify-center gap-2 bg-amber-300 hover:bg-amber-200 text-slate-900 font-display text-base font-extrabold py-3.5 px-4 border-4 border-slate-900 rounded-2xl shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all duration-100 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white whitespace-nowrap"
        >
          <RotateCcw className="w-5 h-5 stroke-[2.5]" />
          <span>Main Lagi ({major.name})</span>
        </button>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onChangeMajor}
            className="flex items-center justify-center gap-1.5 bg-white hover:bg-slate-100 text-slate-900 font-display text-sm font-extrabold py-2.5 px-3 border-4 border-slate-900 rounded-xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] active:translate-x-1 active:translate-y-1 active:shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] transition-all duration-100 cursor-pointer whitespace-nowrap"
          >
            <Users className="w-4 h-4 stroke-[2.5]" />
            <span>Ganti Jurusan</span>
          </button>

          <button
            type="button"
            onClick={onOpenEncyclopedia}
            className="flex items-center justify-center gap-1.5 bg-sky-200 hover:bg-sky-100 text-slate-900 font-display text-sm font-extrabold py-2.5 px-3 border-4 border-slate-900 rounded-xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] active:translate-x-1 active:translate-y-1 active:shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] transition-all duration-100 cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4 stroke-[2.5]" />
            <span>Nasib ({unlockedCount}/{ENDINGS.length})</span>
          </button>
        </div>
      </div>
    </div>
  );
};
