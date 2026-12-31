import React, { useMemo, useState } from 'react';
import { IndividualFocus, Player, PositionGroup, SaveState, TrainingConfig, TrainingFocus, TrainingIntensity } from '../types/fm';
import { getOverallColorClass, getPositionColorClass, getPositionGroup } from '../engine/attributes';

interface TrainingViewProps {
  state: SaveState;
  onUpdateTraining: (next: TrainingConfig) => void;
  onSetPlayerFocus: (playerId: string, focus: IndividualFocus) => void;
  onSelectPlayer: (player: Player) => void;
}

const FOCUS_CARDS: { id: TrainingFocus; title: string; effect: string; desc: string }[] = [
  { id: 'equilibrado', title: 'Equilibrado', effect: '+3% famil. / +3% evol.', desc: 'Manutenção física, técnica e tática durante toda a semana.' },
  { id: 'tatico', title: 'Tático & Posicionamento', effect: '+5% famil. / semana', desc: 'Acelera a assimilação da formação e instruções da equipe.' },
  { id: 'fisico', title: 'Físico & Resistência', effect: '+2 ritmo / +5% evol.', desc: 'Aumenta vigor diário e acelera preparo de pré-temporada.' },
  { id: 'ofensivo', title: 'Ataque & Finalização', effect: '+6% evol. ataque', desc: 'Acelera evolução de pontas, meias ofensivos e centroavantes.' },
  { id: 'defensivo', title: 'Organização Defensiva', effect: '+6% evol. defesa', desc: 'Acelera evolução de goleiros, zagueiros, laterais e volantes.' },
  { id: 'recuperacao', title: 'Recuperação Ativa', effect: '+3 cond./dia · baixo risco', desc: 'Recupera energia rapidamente e reduz chance de lesão no treino.' },
];

export const TrainingView: React.FC<TrainingViewProps> = ({
  state,
  onUpdateTraining,
  onSetPlayerFocus,
  onSelectPlayer,
}) => {
  const clubId = state.manager.clubId;
  const tr = state.training;
  const [posFilter, setPosFilter] = useState<'ALL' | PositionGroup>('ALL');

  const allSquad = useMemo(
    () =>
      Object.values(state.players)
        .filter((p) => p.clubId === clubId)
        .sort((a, b) => a.age - b.age || b.potential - a.potential),
    [state.players, clubId]
  );

  const squad = useMemo(
    () => allSquad.filter((p) => posFilter === 'ALL' || getPositionGroup(p.position) === posFilter),
    [allSquad, posFilter]
  );

  const avgCond = allSquad.length
    ? Math.round(allSquad.reduce((s, p) => s + p.condition, 0) / allSquad.length)
    : 0;
  const avgSharp = allSquad.length
    ? Math.round(allSquad.reduce((s, p) => s + p.sharpness, 0) / allSquad.length)
    : 0;
  const injuredCount = allSquad.filter((p) => p.injuryDays > 0).length;
  const developingCount = allSquad.filter((p) => p.age <= 25 && p.overall < p.potential).length;

  return (
    <div className="space-y-6">
      {/* Top metrics & intensity selector */}
      <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-5 flex flex-wrap items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-7">
          <div>
            <div className="text-[11px] text-slate-400">Condição Média</div>
            <div className="font-mono-num text-2xl font-bold text-emerald-400">{avgCond}%</div>
          </div>
          <div>
            <div className="text-[11px] text-slate-400">Ritmo Médio</div>
            <div className="font-mono-num text-2xl font-bold text-sky-300">{avgSharp}%</div>
          </div>
          <div>
            <div className="text-[11px] text-slate-400">Familiaridade</div>
            <div className="font-mono-num text-2xl font-bold text-white">
              {state.tactics[clubId]?.familiarity || 70}%
            </div>
          </div>
          <div>
            <div className="text-[11px] text-slate-400">Em Evolução</div>
            <div className="font-mono-num text-2xl font-bold text-amber-300">{developingCount}</div>
          </div>
          <div>
            <div className="text-[11px] text-slate-400">Lesionados</div>
            <div className={`font-mono-num text-2xl font-bold ${injuredCount ? 'text-rose-400' : 'text-slate-300'}`}>
              {injuredCount}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 items-end">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs text-slate-400">Intensidade:</span>
            <div className="flex items-center gap-1 p-1 bg-[#080d17] border border-slate-800 rounded-md">
              {([
                ['leve', 'Leve'],
                ['normal', 'Normal'],
                ['pesada', 'Pesada'],
              ] as [TrainingIntensity, string][]).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => onUpdateTraining({ ...tr, intensity: id })}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                    tr.intensity === id
                      ? id === 'pesada'
                        ? 'bg-amber-600 text-white'
                        : 'bg-emerald-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={tr.restAfterMatch}
              onChange={(e) => onUpdateTraining({ ...tr, restAfterMatch: e.target.checked })}
              className="accent-emerald-500 cursor-pointer"
            />
            Descanso regenerativo pós-jogo (+4% condição)
          </label>
        </div>
      </div>

      {/* Fatigue warning & Medical Department (DM) */}
      {(avgCond < 80 || injuredCount > 0) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {avgCond < 80 && (
            <div className="bg-amber-500/10 border border-amber-500/35 rounded-lg p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-amber-300">
                  Elenco desgastado (condição média {avgCond}%)
                </div>
                <div className="text-[11px] text-amber-100/80 mt-0.5">
                  Reduza a carga semanal para acelerar a recuperação e evitar novas lesões.
                </div>
              </div>
              <button
                onClick={() => onUpdateTraining({ ...tr, intensity: 'leve', focus: 'recuperacao', restAfterMatch: true })}
                className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap"
              >
                Ativar Recuperação
              </button>
            </div>
          )}
          {injuredCount > 0 && (
            <div className="bg-rose-500/10 border border-rose-500/35 rounded-lg p-4 space-y-2">
              <div className="text-xs font-semibold text-rose-300">
                Departamento Médico ({injuredCount} em tratamento)
              </div>
              <div className="space-y-1.5">
                {allSquad
                  .filter((p) => p.injuryDays > 0)
                  .sort((a, b) => b.injuryDays - a.injuryDays)
                  .map((p) => (
                    <div key={p.id} className="flex items-center justify-between text-xs">
                      <button
                        onClick={() => onSelectPlayer(p)}
                        className="text-slate-100 hover:text-emerald-300 font-medium cursor-pointer"
                      >
                        {p.name}{' '}
                        <span className="text-[11px] text-slate-400">
                          · {p.injuryName || 'Lesão muscular'}
                        </span>
                      </button>
                      <span className="font-mono-num text-[11px] font-semibold text-rose-300">
                        {p.injuryDays} dia(s)
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Weekly cycle bar */}
      <div className="bg-[#0e1625] border border-slate-800 rounded-lg px-5 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="text-xs text-slate-300">
          Ciclo semanal de treinamento (fechamento todo domingo)
        </div>
        <div className="flex items-center gap-3 min-w-[220px]">
          <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all"
              style={{ width: `${Math.min(100, Math.max(8, tr.weeklyProgress))}%` }}
            />
          </div>
          <span className="font-mono-num text-xs text-emerald-400 w-9 text-right">
            {tr.weeklyProgress}%
          </span>
        </div>
      </div>

      {/* Focus presets */}
      <div>
        <h3 className="font-display text-lg font-bold text-white mb-3">
          Plano de Treinamento da Semana
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {FOCUS_CARDS.map((card) => {
            const active = tr.focus === card.id;
            return (
              <button
                key={card.id}
                onClick={() => onUpdateTraining({ ...tr, focus: card.id })}
                className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#142238] border-emerald-500'
                    : 'bg-[#0e1625] border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-white">{card.title}</span>
                  <span className={`text-[11px] font-medium ${active ? 'text-emerald-400' : 'text-slate-500'}`}>
                    {active ? 'Ativo' : card.effect}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{card.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Individual focus table */}
      <div className="bg-[#0e1625] border border-slate-800 rounded-lg overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-white">
              Desenvolvimento Individual
            </h3>
            <span className="text-xs text-slate-400">
              Atletas até 25 anos com foco individual ganham +4% de chance de evolução semanal
            </span>
          </div>
          <select
            value={posFilter}
            onChange={(e) => setPosFilter(e.target.value as 'ALL' | PositionGroup)}
            className="px-3 py-1.5 bg-[#080d17] border border-slate-700 rounded text-xs text-slate-200"
          >
            <option value="ALL">Todas as Posições</option>
            <option value="GK">Goleiros</option>
            <option value="DEF">Defensores</option>
            <option value="MID">Meio-Campistas</option>
            <option value="ATT">Atacantes</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs whitespace-nowrap">
            <thead>
              <tr className="text-[11px] text-slate-400 border-b border-slate-800 bg-[#0b1220]">
                <th className="py-3 pl-4 text-left font-medium">Pos</th>
                <th className="py-3 px-2 text-left font-medium">Jogador</th>
                <th className="py-3 px-2 text-right font-medium">Idade</th>
                <th className="py-3 px-2 text-right font-medium">OVR</th>
                <th className="py-3 px-2 text-right font-medium">POT</th>
                <th className="py-3 px-2 text-right font-medium">Margem</th>
                <th className="py-3 px-2 text-right font-medium">Condição</th>
                <th className="py-3 px-2 text-right font-medium">Ritmo</th>
                <th className="py-3 pr-4 text-right font-medium">Foco Individual</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {squad.map((p) => {
                const margin = Math.max(0, p.potential - p.overall);
                return (
                  <tr key={p.id} className="hover:bg-[#152238]/60">
                    <td className={`py-2.5 pl-4 font-mono-num font-bold ${getPositionColorClass(p.position)}`}>
                      {p.position}
                    </td>
                    <td className="py-2.5 px-2">
                      <button
                        onClick={() => onSelectPlayer(p)}
                        className="text-slate-100 hover:text-emerald-300 font-medium cursor-pointer"
                      >
                        {p.name}
                      </button>
                      {p.injuryDays > 0 && (
                        <span className="text-[11px] text-rose-400 ml-2">DM ({p.injuryDays}d)</span>
                      )}
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono-num text-slate-300">{p.age}</td>
                    <td className={`py-2.5 px-2 text-right font-mono-num font-bold ${getOverallColorClass(p.overall)}`}>
                      {p.overall}
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono-num text-amber-300">{p.potential}</td>
                    <td className="py-2.5 px-2 text-right font-mono-num text-emerald-400">
                      {margin > 0 && p.age <= 25 ? `+${margin}` : '-'}
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono-num text-slate-300">{p.condition}%</td>
                    <td className="py-2.5 px-2 text-right font-mono-num text-slate-400">{p.sharpness}%</td>
                    <td className="py-2.5 pr-4 text-right">
                      <select
                        value={p.individualFocus}
                        onChange={(e) => onSetPlayerFocus(p.id, e.target.value as IndividualFocus)}
                        className="px-2.5 py-1 bg-[#080d17] border border-slate-700 rounded text-[11px] text-slate-200 focus:outline-none focus:border-emerald-500"
                      >
                        <option value="nenhum">Padrão da Equipe</option>
                        <option value="finalizacao">Finalização</option>
                        <option value="passe">Passe e Visão</option>
                        <option value="drible">Drible e Controle</option>
                        <option value="marcacao">Marcação e Desarme</option>
                        <option value="velocidade">Velocidade</option>
                        <option value="resistencia">Resistência</option>
                        <option value="goleiro">Goleiro</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
