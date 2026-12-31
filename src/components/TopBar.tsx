import React from 'react';
import { ActiveTab, Club, Fixture } from '../types/fm';
import { formatDatePt, formatMoney } from '../engine/attributes';
import { FastForward, Play, Volume2, VolumeX } from 'lucide-react';

interface TopBarProps {
  activeTab: ActiveTab;
  currentDate: string;
  club: Club;
  nextFixture: Fixture | null;
  muted: boolean;
  isUnemployed?: boolean;
  onToggleMute: () => void;
  onAdvanceDay: () => void;
  onAdvanceToEvent: () => void;
  onPlayMatch: (fixture: Fixture) => void;
}

const TAB_TITLES: Record<ActiveTab, string> = {
  inicio: 'Central de Comando',
  elenco: 'Elenco Principal',
  taticas: 'Táticas e Escalação',
  calendario: 'Calendário da Temporada',
  transferencias: 'Mercado de Transferências',
  olheiros: 'Central de Olheiros',
  treinamento: 'Treinamento Semanal',
  competicoes: 'Competições e Tabelas',
  selecoes: 'Seleções e Data FIFA',
  empregos: 'Carreira e Empregos',
  financas: 'Finanças e Diretoria',
  base: 'Categorias de Base (Sub-20)',
  online: 'Multiplayer Online',
};

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  currentDate,
  club,
  nextFixture,
  muted,
  isUnemployed,
  onToggleMute,
  onAdvanceDay,
  onAdvanceToEvent,
  onPlayMatch,
}) => {
  const isMatchDay = !isUnemployed && nextFixture && nextFixture.date <= currentDate;

  return (
    <header className="h-[60px] bg-[#0b1220]/95 border-b border-slate-800/80 px-6 flex items-center justify-between gap-6 sticky top-0 z-20 backdrop-blur-sm">
      <div className="flex items-baseline gap-4 min-w-0">
        <h1 className="font-display text-2xl font-bold text-white tracking-tight whitespace-nowrap truncate">
          {TAB_TITLES[activeTab]}
        </h1>
        <span className="hidden md:inline text-xs text-slate-400 whitespace-nowrap shrink-0 tabular-nums">
          {formatDatePt(currentDate, true)}
        </span>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        {isUnemployed ? (
          <div className="hidden lg:flex items-center text-xs text-amber-300 font-medium whitespace-nowrap">
            Livre no Mercado
          </div>
        ) : (
          <div className="hidden lg:flex items-center gap-5 text-xs">
            <div className="whitespace-nowrap">
              <span className="text-slate-400">Caixa: </span>
              <span className={`font-mono-num font-semibold ${club.balance >= 0 ? 'text-slate-100' : 'text-rose-400'}`}>
                {formatMoney(club.balance)}
              </span>
            </div>
            <div className="whitespace-nowrap">
              <span className="text-slate-400">Transferências: </span>
              <span className="font-mono-num font-semibold text-emerald-400">{formatMoney(club.transferBudget)}</span>
            </div>
          </div>
        )}

        <button
          onClick={onToggleMute}
          title={muted ? 'Ativar som' : 'Silenciar'}
          className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors cursor-pointer"
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        {isMatchDay && nextFixture ? (
          <button
            onClick={() => onPlayMatch(nextFixture)}
            className="flex items-center gap-2 px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Jogar Partida
          </button>
        ) : (
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onAdvanceDay}
              title="Avançar 1 dia"
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              +1 dia
            </button>
            <button
              onClick={onAdvanceToEvent}
              title="Avançar até o próximo jogo ou decisão importante"
              className="flex items-center gap-2 px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FastForward className="w-3.5 h-3.5" />
              Continuar
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
