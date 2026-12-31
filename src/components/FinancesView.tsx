import React, { useMemo, useState } from 'react';
import { SaveState } from '../types/fm';
import { formatMoney } from '../engine/attributes';
import { CheckCircle2 } from 'lucide-react';

export type BoardRequestType =
  | 'transfer_budget'
  | 'wage_budget'
  | 'youth_facility'
  | 'stadium_expansion';

interface FinancesViewProps {
  state: SaveState;
  onAdjustBudget: (newTransferBudget: number, newWageBudget: number) => void;
  onBoardRequest?: (type: BoardRequestType) => void;
}

export const FinancesView: React.FC<FinancesViewProps> = ({
  state,
  onAdjustBudget,
  onBoardRequest,
}) => {
  const club = state.clubs[state.manager.clubId];
  const squad = useMemo(
    () => Object.values(state.players).filter((p) => p.clubId === club.id),
    [state.players, club.id]
  );
  const currentWeeklyWages = squad.reduce((s, p) => s + p.salary, 0);
  const wageUsagePct = club.wageBudget > 0 ? Math.round((currentWeeklyWages / club.wageBudget) * 100) : 0;

  // Dynamic slider scaling so small South American clubs and European giants conserve total budget pool accurately
  const totalPool = Math.max(100_000, club.transferBudget + club.wageBudget * 52);
  const minWagePool = Math.min(totalPool, Math.round(currentWeeklyWages * 0.8) * 52);
  const maxTransfer = Math.max(0, Math.min(Math.round(totalPool * 0.78), totalPool - minWagePool));
  const step = totalPool >= 100_000_000 ? 1_000_000 : totalPool >= 20_000_000 ? 250_000 : 25_000;

  const [sliderTransfer, setSliderTransfer] = useState(Math.min(club.transferBudget, maxTransfer));
  const [savedNotice, setSavedNotice] = useState(false);

  React.useEffect(() => {
    setSliderTransfer(Math.min(club.transferBudget, maxTransfer));
  }, [club.id, club.transferBudget, maxTransfer]);

  const clampedTransfer = Math.max(0, Math.min(sliderTransfer, maxTransfer));
  const previewWageBudget = Math.max(0, Math.round((totalPool - clampedTransfer) / 52));

  const handleApply = () => {
    onAdjustBudget(clampedTransfer, previewWageBudget);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const maxCashFlow = Math.max(1, ...state.finances.flatMap((f) => [f.income, f.expenses]));
  const lastMonth = state.finances[state.finances.length - 1];
  const lastProfit = lastMonth ? lastMonth.income - lastMonth.expenses : 0;

  const topEarners = useMemo(
    () => [...squad].sort((a, b) => b.salary - a.salary).slice(0, 6),
    [squad]
  );

  return (
    <div className="space-y-6">
      {/* Top KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-5">
          <div className="text-xs text-slate-400">Saldo em Caixa</div>
          <div className={`font-mono-num text-2xl font-bold mt-1 ${club.balance >= 0 ? 'text-white' : 'text-rose-400'}`}>
            {formatMoney(club.balance)}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Resultado mensal:{' '}
            <span className={lastProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
              {lastProfit >= 0 ? '+' : ''}{formatMoney(lastProfit)}
            </span>
          </div>
        </div>
        <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-5">
          <div className="text-xs text-slate-400">Orçamento de Transferências</div>
          <div className="font-mono-num text-2xl font-bold text-emerald-400 mt-1">
            {formatMoney(club.transferBudget)}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Verba livre para contratações</div>
        </div>
        <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-5">
          <div className="text-xs text-slate-400">Folha Salarial Semanal</div>
          <div className="font-mono-num text-2xl font-bold text-white mt-1">
            {formatMoney(currentWeeklyWages)}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Teto: {formatMoney(club.wageBudget)}/sem ({wageUsagePct}%)
          </div>
          <div className={`text-[11px] font-mono-num mt-0.5 ${club.wageBudget - currentWeeklyWages >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            Livre: {formatMoney(club.wageBudget - currentWeeklyWages)}/sem
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-2">
            <div
              className={`h-full rounded-full ${wageUsagePct > 100 ? 'bg-rose-500' : wageUsagePct > 88 ? 'bg-amber-500' : 'bg-emerald-500'}`}
              style={{ width: `${Math.min(100, wageUsagePct)}%` }}
            />
          </div>
        </div>
        <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-5">
          <div className="text-xs text-slate-400">Confiança da Diretoria</div>
          <div className="font-mono-num text-2xl font-bold text-amber-300 mt-1">
            {club.boardConfidence}%
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Aprovação da torcida: {club.fanConfidence}%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Budget Adjustment Slider */}
        <section className="xl:col-span-6 bg-[#0e1625] border border-slate-800 rounded-lg p-6 space-y-5">
          <div>
            <h3 className="font-display text-xl font-bold text-white">Ajuste de Orçamento</h3>
            <p className="text-xs text-slate-400 mt-1">
              Transfira recursos entre a verba de contratações e o teto salarial anual do elenco.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">
                Transferências:{' '}
                <span className="font-mono-num text-emerald-400 font-semibold">{formatMoney(clampedTransfer)}</span>
              </span>
              <span className="text-slate-400">
                Salários/sem:{' '}
                <span className="font-mono-num text-white font-semibold">{formatMoney(previewWageBudget)}</span>
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={maxTransfer}
              step={step}
              value={Math.min(sliderTransfer, maxTransfer)}
              onChange={(e) => setSliderTransfer(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between gap-4 pt-2">
            <button
              onClick={handleApply}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
            >
              Aplicar Ajuste Financeiro
            </button>
            {savedNotice && (
              <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                Orçamento atualizado
              </span>
            )}
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-2">
            <div className="text-xs font-semibold text-slate-300">Objetivos da Diretoria</div>
            <div className="text-xs text-slate-400">Meta principal: {club.objective}</div>
            <div className="text-xs text-slate-400">
              Situação salarial:{' '}
              {currentWeeklyWages <= club.wageBudget ? (
                <span className="text-emerald-400">Dentro do teto ({wageUsagePct}%)</span>
              ) : (
                <span className="text-rose-400">Acima do orçamento permitido ({wageUsagePct}%)</span>
              )}
            </div>
          </div>
        </section>

        {/* Monthly Cash Flow Chart */}
        <section className="xl:col-span-6 bg-[#0e1625] border border-slate-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display text-xl font-bold text-white">Fluxo de Caixa Mensal</h3>
            <div className="flex items-center gap-4 text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-sm inline-block" /> Receitas
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-rose-500/80 rounded-sm inline-block" /> Despesas
              </span>
            </div>
          </div>

          <div className="flex items-end gap-4 h-[180px] pt-4 border-b border-slate-800">
            {state.finances.map((m) => (
              <div key={m.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <div className="flex items-end gap-1 h-full w-full justify-center">
                  <div
                    className="w-5 bg-emerald-500 rounded-t-sm"
                    style={{ height: `${Math.max(8, (m.income / maxCashFlow) * 100)}%` }}
                    title={`Receita: ${formatMoney(m.income)}`}
                  />
                  <div
                    className="w-5 bg-rose-500/80 rounded-t-sm"
                    style={{ height: `${Math.max(8, (m.expenses / maxCashFlow) * 100)}%` }}
                    title={`Despesa: ${formatMoney(m.expenses)}`}
                  />
                </div>
                <span className="text-[11px] text-slate-400 font-mono-num">{m.label}</span>
              </div>
            ))}
          </div>

          {lastMonth && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 text-xs">
              <div>
                <div className="text-slate-400">Bilheteria</div>
                <div className="font-mono-num text-white mt-0.5">{formatMoney(lastMonth.tickets)}</div>
              </div>
              <div>
                <div className="text-slate-400">Direitos de TV</div>
                <div className="font-mono-num text-white mt-0.5">{formatMoney(lastMonth.tv)}</div>
              </div>
              <div>
                <div className="text-slate-400">Patrocínios</div>
                <div className="font-mono-num text-white mt-0.5">{formatMoney(lastMonth.sponsors)}</div>
              </div>
              <div>
                <div className="text-slate-400">Transferências</div>
                <div className={`font-mono-num mt-0.5 ${lastMonth.transfers >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {lastMonth.transfers >= 0 ? '+' : ''}{formatMoney(lastMonth.transfers)}
                </div>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Board Requests Panel (FM Classic) */}
      {onBoardRequest && (
        <section className="bg-[#0e1625] border border-slate-800 rounded-lg p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-xl font-bold text-white">Reunião com a Diretoria</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Solicite investimentos extras ao conselho. A aprovação depende do saldo em caixa e da confiança ({club.boardConfidence}%).
              </p>
            </div>
            <span className="text-[11px] font-mono-num text-slate-400">
              Capacidade atual: {club.stadiumCapacity.toLocaleString('pt-BR')} lugares
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            {([
              {
                id: 'transfer_budget' as BoardRequestType,
                title: 'Aumentar Verba',
                desc: 'Solicitar reforço imediato para o orçamento de transferências.',
                req: 'Confiança ≥ 52%',
              },
              {
                id: 'wage_budget' as BoardRequestType,
                title: 'Ampliar Folha Salarial',
                desc: 'Aumentar o teto semanal para renovações e grandes reforços.',
                req: 'Confiança ≥ 50%',
              },
              {
                id: 'youth_facility' as BoardRequestType,
                title: 'Investir na Base Sub-20',
                desc: 'Aporte para captar e revelar uma nova promessa imediatamente.',
                req: 'Caixa positivo',
              },
              {
                id: 'stadium_expansion' as BoardRequestType,
                title: 'Expandir Estádio',
                desc: 'Aumentar capacidade em +3.500 lugares para elevar bilheteria.',
                req: 'Confiança ≥ 62%',
              },
            ]).map((item) => (
              <button
                key={item.id}
                onClick={() => onBoardRequest(item.id)}
                className="text-left p-4 rounded-md bg-[#0b1220] hover:bg-[#152238] border border-slate-800 hover:border-emerald-500/45 transition-colors cursor-pointer flex flex-col justify-between gap-2.5"
              >
                <div>
                  <div className="text-xs font-semibold text-white">{item.title}</div>
                  <div className="text-[11px] text-slate-400 mt-1 leading-relaxed">{item.desc}</div>
                </div>
                <div className="text-[10px] font-mono-num text-emerald-400">{item.req} · Solicitar →</div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Top Earners Table */}
      <section className="bg-[#0e1625] border border-slate-800 rounded-lg overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-white">Maiores Salários do Elenco</h3>
          <span className="text-xs text-slate-400">
            Custo anual estimado:{' '}
            <span className="font-mono-num text-white">{formatMoney(currentWeeklyWages * 52)}</span>
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs whitespace-nowrap">
            <thead>
              <tr className="text-[11px] text-slate-400 border-b border-slate-800 bg-[#0b1220]">
                <th className="py-2.5 pl-4 text-left font-medium">Jogador</th>
                <th className="py-2.5 px-2 text-left font-medium">Posição</th>
                <th className="py-2.5 px-2 text-right font-medium">Salário/sem</th>
                <th className="py-2.5 px-2 text-right font-medium">Custo Anual</th>
                <th className="py-2.5 px-2 text-right font-medium">% da Folha</th>
                <th className="py-2.5 pr-4 text-right font-medium">Contrato até</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {topEarners.map((p) => {
                const share = currentWeeklyWages > 0 ? ((p.salary / currentWeeklyWages) * 100).toFixed(1) : '0.0';
                const expiring = p.contractUntil <= state.seasonYear;
                return (
                  <tr key={p.id} className="hover:bg-[#152238]/60">
                    <td className="py-2.5 pl-4 font-medium text-slate-100">{p.name}</td>
                    <td className="py-2.5 px-2 text-slate-400 font-mono-num">{p.position}</td>
                    <td className="py-2.5 px-2 text-right font-mono-num text-white">{formatMoney(p.salary)}</td>
                    <td className="py-2.5 px-2 text-right font-mono-num text-slate-300">{formatMoney(p.salary * 52)}</td>
                    <td className="py-2.5 px-2 text-right font-mono-num text-slate-400">{share}%</td>
                    <td className={`py-2.5 pr-4 text-right font-mono-num ${expiring ? 'text-rose-400 font-semibold' : 'text-slate-300'}`}>
                      Jun/{p.contractUntil}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
