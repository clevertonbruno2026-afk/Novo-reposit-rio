/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  ActiveTab,
  ContinentId,
  Fixture,
  FormationId,
  IndividualFocus,
  LiveMatchState,
  ManagerProfile,
  Player,
  SaveState,
  TacticsConfig,
  TrainingConfig,
} from './types/fm';
import {
  ALL_DATABASE_COUNTRIES,
  advanceOneDay,
  clearGameState,
  createNewCareer,
  getNextUserFixture,
  loadGameState,
  saveGameState,
  startNextSeason,
} from './engine/season';
import { commitMatchResult } from './engine/matchEngine';
import {
  acceptNationalTeamJob,
  applyForNationalVacancy,
  autoPickNationalSquad,
  ensureInternationalState,
  pickBestNationalXI,
  resignNationalTeamJob,
} from './engine/international';
import {
  applyForVacancy,
  hireUserAtClub,
  resignUserClub,
} from './engine/jobMarket';
import { sound } from './engine/audio';
import { formatMoney } from './engine/attributes';
import { INITIAL_CLUBS } from './data/clubs';
import { CareerSetup } from './components/CareerSetup';
import { SplashIntro } from './components/SplashIntro';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { DashboardView } from './components/DashboardView';
import { SquadView } from './components/SquadView';
import { TacticsView } from './components/TacticsView';
import { MatchDayView } from './components/MatchDayView';
import { TransfersView } from './components/TransfersView';
import { ScoutingView } from './components/ScoutingView';
import { TrainingView } from './components/TrainingView';
import { CompetitionsView } from './components/CompetitionsView';
import { CalendarView } from './components/CalendarView';
import { FinancesView, BoardRequestType } from './components/FinancesView';
import { YouthAcademyView } from './components/YouthAcademyView';
import { NationalTeamsView } from './components/NationalTeamsView';
import { JobMarketView } from './components/JobMarketView';
import { PlayerModal } from './components/PlayerModal';
import { PressConferenceModal, PressConferenceResult } from './components/PressConferenceModal';
import { OnlineView } from './components/OnlineView';
import { ErrorBoundary } from './components/ErrorBoundary';

function cloneState(s: SaveState): SaveState {
  return JSON.parse(JSON.stringify(s)) as SaveState;
}

export default function App() {
  const [savedSnapshot, setSavedSnapshot] = useState<SaveState | null>(() => loadGameState());
  const [gameState, setGameState] = useState<SaveState | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('inicio');
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [activeMatch, setActiveMatch] = useState<Fixture | null>(null);
  const [offerPlayer, setOfferPlayer] = useState<Player | null>(null);
  const [muted, setMuted] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [showSplash, setShowSplash] = useState(true);
  const [showPressConf, setShowPressConf] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  useEffect(() => {
    sound.muted = muted;
  }, [muted]);

  const commitState = (updater: (draft: SaveState) => void) => {
    setGameState((prev) => {
      if (!prev) return prev;
      const draft = cloneState(prev);
      updater(draft);
      saveGameState(draft);
      setSavedSnapshot(draft);
      return draft;
    });
  };

  const handleStartCareer = (
    name: string,
    nationality: string,
    style: ManagerProfile['style'],
    clubId: string,
    config?: { activeContinents: ContinentId[]; activeCountries: string[] }
  ) => {
    sound.playClick();
    const fresh = createNewCareer(name, nationality, style, clubId, config);
    setGameState(fresh);
    setSavedSnapshot(fresh);
    setActiveTab('inicio');
    showToast(`Carreira iniciada no ${fresh.clubs[clubId].shortName}.`);
  };

  const handleContinueCareer = () => {
    sound.playClick();
    const loaded = loadGameState();
    if (loaded) {
      setGameState(loaded);
      setActiveTab('inicio');
    }
  };

  const handleDeleteSavedCareer = () => {
    sound.playClick();
    clearGameState();
    setSavedSnapshot(null);
    showToast('Carreira salva removida.');
  };

  const handleAdvanceDay = () => {
    sound.playClick();
    commitState((draft) => {
      const res = advanceOneDay(draft);
      if (res.matchToday) {
        const oppId =
          res.matchToday.homeClubId === draft.manager.clubId
            ? res.matchToday.awayClubId
            : res.matchToday.homeClubId;
        showToast(`Dia de jogo! Enfrente o ${draft.clubs[oppId]?.shortName}.`);
      } else if (res.messagesAdded > 0) {
        showToast(`${res.messagesAdded} nova(s) mensagem(ns) na Caixa de Entrada.`);
      }
    });
  };

  const handleAdvanceToEvent = () => {
    sound.playClick();
    commitState((draft) => {
      const userClubId = draft.manager.clubId;
      let days = 0;
      let stoppedByMatch: Fixture | null = null;
      let totalImportant = 0;
      for (let i = 0; i < 14; i++) {
        const res = advanceOneDay(draft);
        days++;
        if (res.matchToday) {
          stoppedByMatch = res.matchToday;
          break;
        }
        const recentImportant = draft.inbox
          .slice(0, res.messagesAdded)
          .filter((m) => m.important && m.action?.status === 'pending').length;
        if (recentImportant > 0) {
          totalImportant = recentImportant;
          break;
        }
      }
      if (stoppedByMatch) {
        const oppId =
          stoppedByMatch.homeClubId === userClubId
            ? stoppedByMatch.awayClubId
            : stoppedByMatch.homeClubId;
        showToast(`Dia de jogo (+${days}d)! Enfrente o ${draft.clubs[oppId]?.shortName}.`);
      } else if (totalImportant > 0) {
        showToast(`Avançou ${days} dia(s): decisão importante na Caixa de Entrada.`);
      } else {
        showToast(`Avançou ${days} dia(s) até ${draft.currentDate.split('-').reverse().join('/')}.`);
      }
    });
  };

  const handleMatchFinished = (live: LiveMatchState) => {
    commitState((draft) => {
      commitMatchResult(live, draft);
    });
    setActiveMatch(null);
    setActiveTab('inicio');
    showToast('Resultado registrado na classificação e nas estatísticas.');
  };

  const handleRenewContract = (playerId: string, newSalary: number, years: number) => {
    let renewedTo = 0;
    let capped = false;
    commitState((draft) => {
      const p = draft.players[playerId];
      if (!p) return;
      const maxYear = draft.seasonYear + 5;
      if (p.contractUntil >= maxYear) {
        capped = true;
        return;
      }
      const nextYear = Math.min(maxYear, p.contractUntil + years);
      p.salary = newSalary;
      p.contractUntil = nextYear;
      p.morale = Math.min(100, p.morale + 10);
      renewedTo = nextYear;
    });
    if (capped) {
      showToast('O contrato já está no limite máximo permitido (5 temporadas).');
    } else if (renewedTo > 0) {
      showToast(`Contrato renovado até Jun/${renewedTo}!`);
    }
  };

  const handleToggleTransferList = (playerId: string) => {
    commitState((draft) => {
      const p = draft.players[playerId];
      if (p) p.transferListed = !p.transferListed;
    });
  };

  const handlePraisePlayer = (playerId: string) => {
    commitState((draft) => {
      const p = draft.players[playerId];
      if (p) p.morale = Math.min(100, p.morale + 8);
    });
  };

  const handleCriticizePlayer = (playerId: string) => {
    commitState((draft) => {
      const p = draft.players[playerId];
      if (!p) return;
      const avg = p.stats.ratingCount ? p.stats.ratingSum / p.stats.ratingCount : 6.7;
      const accepted = avg < 6.8 || p.attributes.workRate >= 13;
      if (accepted) {
        p.sharpness = Math.min(100, p.sharpness + 6);
        p.morale = Math.min(100, p.morale + 2);
      } else {
        p.morale = Math.max(25, p.morale - 7);
      }
      draft.inbox.unshift({
        id: `msg_crit_${Date.now()}`,
        date: draft.currentDate,
        from: p.name,
        role: 'Reação do Elenco',
        subject: accepted
          ? `${p.name} aceitou sua cobrança`
          : `${p.name} ficou insatisfeito com a crítica`,
        body: accepted
          ? `"Concordo que posso render mais, professor. Vou dobrar o foco nos treinos para recuperar o nível." (+ritmo de jogo)`
          : `"Achei a cobrança injusta pelo meu momento atual. Espero ter mais reconhecimento em campo." (-moral)`,
        category: 'diretoria',
        read: false,
      });
    });
  };

  const handlePromisePlayingTime = (playerId: string) => {
    commitState((draft) => {
      const p = draft.players[playerId];
      if (!p) return;
      p.morale = Math.min(100, p.morale + 10);
      draft.inbox.unshift({
        id: `msg_prom_${Date.now()}`,
        date: draft.currentDate,
        from: p.name,
        role: 'Promessa Registrada',
        subject: `Promessa de minutos para ${p.name}`,
        body: `Você prometeu mais oportunidades para ${p.name} nas próximas partidas. O atleta reagiu com motivação (+10 moral).`,
        category: 'contrato',
        read: false,
      });
    });
  };

  const handleOfferToClubs = (playerId: string) => {
    let toastMsg = '';
    commitState((draft) => {
      const p = draft.players[playerId];
      const userClub = draft.clubs[draft.manager.clubId];
      if (!p || !userClub) return;
      p.transferListed = true;

      const hasPendingBid = draft.inbox.some(
        (m) =>
          m.action?.type === 'incoming_bid' &&
          m.action.status === 'pending' &&
          m.action.playerId === p.id
      );
      if (hasPendingBid) {
        toastMsg = `Já existe uma proposta pendente por ${p.name} na Caixa de Entrada.`;
        return;
      }

      const candidates = Object.values(draft.clubs).filter(
        (c) => c.id !== userClub.id && c.transferBudget >= p.marketValue * 0.65
      );
      const buyer =
        candidates.length > 0
          ? candidates[Math.floor(Math.random() * candidates.length)]
          : Object.values(draft.clubs).find((c) => c.id !== userClub.id);
      if (!buyer) return;

      const amount = Math.round((p.marketValue * (0.82 + Math.random() * 0.25)) / 10000) * 10000;
      draft.inbox.unshift({
        id: `msg_offer_${Date.now()}`,
        date: draft.currentDate,
        from: buyer.name,
        role: 'Proposta Oficial',
        subject: `Proposta de ${formatMoney(amount)} por ${p.name}`,
        body: `Após você oferecer ${p.name} ao mercado, o ${buyer.shortName} apresentou proposta oficial de ${formatMoney(amount)} pela transferência definitiva.`,
        category: 'transferencia',
        read: false,
        important: true,
        action: {
          type: 'incoming_bid',
          playerId: p.id,
          fromClubId: buyer.id,
          amount,
          status: 'pending',
        },
      });
      toastMsg = `${buyer.shortName} fez uma proposta por ${p.name}!`;
    });
    if (toastMsg) showToast(toastMsg);
  };

  const handleOpenPressConference = () => {
    if (!gameState) return;
    const alreadyToday = gameState.inbox.some(
      (m) => m.id.startsWith('msg_press_') && m.date === gameState.currentDate
    );
    if (alreadyToday) {
      showToast('Você já concedeu uma coletiva hoje. Avance o calendário para a próxima entrevista.');
      return;
    }
    setShowPressConf(true);
  };

  const handleCompletePressConference = (res: PressConferenceResult) => {
    setShowPressConf(false);
    let alreadyToday = false;
    commitState((draft) => {
      const c = draft.clubs[draft.manager.clubId];
      if (!c) return;
      if (draft.inbox.some((m) => m.id.startsWith('msg_press_') && m.date === draft.currentDate)) {
        alreadyToday = true;
        return;
      }
      c.boardConfidence = Math.max(5, Math.min(100, c.boardConfidence + res.boardDelta));
      c.fanConfidence = Math.max(5, Math.min(100, c.fanConfidence + res.fanDelta));
      Object.values(draft.players).forEach((p) => {
        if (p.clubId === c.id) {
          p.morale = Math.max(25, Math.min(100, p.morale + res.moraleDelta));
        }
      });
      draft.inbox.unshift({
        id: `msg_press_${Date.now()}`,
        date: draft.currentDate,
        from: 'Imprensa Esportiva',
        role: 'Coletiva de Imprensa',
        subject: res.headline,
        body: `${res.summary}\n\nImpacto imediato: Diretoria ${res.boardDelta >= 0 ? '+' : ''}${res.boardDelta}% · Torcida ${res.fanDelta >= 0 ? '+' : ''}${res.fanDelta}% · Moral do Elenco ${res.moraleDelta >= 0 ? '+' : ''}${res.moraleDelta}.`,
        category: 'imprensa',
        read: false,
      });
    });
    if (alreadyToday) {
      showToast('Você já concedeu uma coletiva hoje.');
      return;
    }
    showToast('Coletiva concluída! Confira a repercussão na Caixa de Entrada.');
  };

  const handleBoardRequest = (type: BoardRequestType) => {
    sound.playClick();
    commitState((draft) => {
      const c = draft.clubs[draft.manager.clubId];
      if (!c) return;

      const curMs = new Date(`${draft.currentDate}T12:00:00`).getTime();
      const recentSame = draft.inbox.find((m) => {
        if (!m.id.startsWith(`msg_board_${type}_`)) return false;
        const msgMs = new Date(`${m.date}T12:00:00`).getTime();
        return Math.floor((curMs - msgMs) / 86_400_000) < 30;
      });
      if (recentSame) {
        const msgMs = new Date(`${recentSame.date}T12:00:00`).getTime();
        const daysLeft = Math.max(1, 30 - Math.floor((curMs - msgMs) / 86_400_000));
        showToast(`Aguarde ${daysLeft} dia(s) para fazer este pedido novamente.`);
        return;
      }

      let approved = false;
      let subject = '';
      let body = '';

      if (type === 'transfer_budget') {
        if (c.boardConfidence >= 52 && c.balance > 0) {
          approved = true;
          const extra = Math.max(500_000, Math.round((c.balance * 0.14) / 100_000) * 100_000);
          c.transferBudget += extra;
          subject = `Diretoria aprova reforço de ${formatMoney(extra)} para transferências`;
          body = `Diante da confiança atual (${c.boardConfidence}%) e do caixa saudável, o conselho liberou ${formatMoney(extra)} extras para contratações.`;
        } else {
          subject = 'Diretoria nega aumento na verba de transferências';
          body = `O conselho entende que o momento financeiro e a confiança atual (${c.boardConfidence}%) não justificam um aporte extra agora.`;
        }
      } else if (type === 'wage_budget') {
        if (c.boardConfidence >= 50) {
          approved = true;
          const extraWage = Math.max(25_000, Math.round((c.wageBudget * 0.12) / 5_000) * 5_000);
          c.wageBudget += extraWage;
          subject = `Teto salarial ampliado em ${formatMoney(extraWage)}/sem`;
          body = `A diretoria concordou em elevar o orçamento semanal para renovações e reforços estratégicos.`;
        } else {
          subject = 'Diretoria recusa ampliação da folha salarial';
          body = `O conselho prefere manter a folha atual até que os resultados em campo melhorem a confiança.`;
        }
      } else if (type === 'youth_facility') {
        if (c.balance > 0) {
          approved = true;
          const cost = Math.min(Math.round(c.balance * 0.08), 2_000_000);
          c.balance -= cost;
          const positions = ['ATA', 'MEI', 'MC', 'PE', 'ZAG', 'VOL'] as const;
          const pos = positions[Math.floor(Math.random() * positions.length)];
          const names = ['Lucas Silva', 'Matheus Costa', 'Gabriel Rocha', 'João Pedro', 'Enzo Ferreira', 'Cauã Oliveira'];
          const yName = names[Math.floor(Math.random() * names.length)];
          const yId = `yp_board_${Date.now()}`;
          const ovr = 62 + Math.floor(Math.random() * 8);
          const pot = Math.min(92, ovr + 16 + Math.floor(Math.random() * 8));
          draft.youthPlayers[yId] = {
            id: yId,
            clubId: c.id,
            name: yName,
            number: 40 + Math.floor(Math.random() * 50),
            position: pos,
            altPositions: [],
            age: 16 + Math.floor(Math.random() * 2),
            nationality: c.country === 'Brasil' ? 'Brasil' : c.country,
            preferredFoot: Math.random() > 0.35 ? 'Direito' : 'Esquerdo',
            overall: ovr,
            potential: pot,
            marketValue: 900_000,
            salary: 8_000,
            contractUntil: draft.seasonYear + 3,
            morale: 90,
            condition: 96,
            sharpness: 88,
            injuryDays: 0,
            suspendedMatches: 0,
            transferListed: false,
            isYouth: true,
            individualFocus: 'nenhum',
            attributes: {
              finishing: 11, passing: 12, dribbling: 13, crossing: 10, shooting: 11,
              tackling: 10, marking: 10, heading: 10, firstTouch: 13, setPieces: 10,
              vision: 12, decisions: 11, positioning: 11, workRate: 13, composure: 11,
              aggression: 10, leadership: 9, teamwork: 12,
              pace: 14, acceleration: 14, stamina: 13, strength: 10, agility: 14, jumping: 11,
              reflexes: 6, handling: 6, kicking: 6, oneOnOnes: 6,
            },
            stats: { apps: 0, starts: 0, minutes: 0, goals: 0, assists: 0, yellowCards: 0, redCards: 0, cleanSheets: 0, xg: 0, ratingSum: 0, ratingCount: 0 },
            form: [],
          };
          subject = `Investimento na Base Sub-20 revela ${yName}!`;
          body = `Com aporte de ${formatMoney(cost)}, a captação da base trouxe ${yName} (${pos}, POT ${pot}) imediatamente para o Sub-20.`;
        } else {
          subject = 'Investimento na base adiado';
          body = 'Com o saldo em caixa negativo, o clube não conseguiu liberar recursos para a captação agora.';
        }
      } else if (type === 'stadium_expansion') {
        if (c.boardConfidence >= 62 && c.balance > 0) {
          approved = true;
          c.stadiumCapacity += 3500;
          subject = `Ampliação do ${c.stadium} aprovada (+3.500 lugares)!`;
          body = `O conselho autorizou a expansão imediata do estádio, agora com capacidade para ${c.stadiumCapacity.toLocaleString('pt-BR')} torcedores — aumentando a renda de bilheteria!`;
        } else {
          subject = 'Expansão do estádio negada';
          body = `O projeto de ampliação exige confiança mínima de 62% e caixa positivo (atual: ${c.boardConfidence}%).`;
        }
      }

      draft.inbox.unshift({
        id: `msg_board_${type}_${draft.currentDate}_${Date.now()}`,
        date: draft.currentDate,
        from: 'Presidência',
        role: 'Diretoria',
        subject,
        body,
        category: 'diretoria',
        read: false,
        important: approved,
      });
      showToast(approved ? 'Pedido aprovado pela diretoria!' : 'Pedido recusado pela diretoria.');
    });
  };

  const handleSetPlayerFocus = (playerId: string, focus: IndividualFocus) => {
    commitState((draft) => {
      const p = draft.players[playerId];
      if (p) p.individualFocus = focus;
    });
  };

  const handleReleasePlayer = (playerId: string) => {
    commitState((draft) => {
      const p = draft.players[playerId];
      if (!p) return;
      const cid = p.clubId;
      const userClub = draft.clubs[cid];
      const severance = Math.round(p.salary * 6);
      if (userClub) {
        userClub.balance -= severance;
      }
      p.clubId = 'free_agent';
      p.transferListed = false;
      const tac = draft.tactics[cid];
      if (tac) {
        tac.startingXI = tac.startingXI.filter((id) => id !== playerId);
        tac.bench = tac.bench.filter((id) => id !== playerId);
        if (tac.captainId === playerId) tac.captainId = tac.startingXI[0] || '';
        if (tac.penaltyTakerId === playerId) tac.penaltyTakerId = tac.startingXI[0] || '';
        if (tac.freeKickTakerId === playerId) tac.freeKickTakerId = tac.startingXI[0] || '';
        if (tac.cornerTakerId === playerId) tac.cornerTakerId = tac.startingXI[0] || '';
      }
      draft.inbox.unshift({
        id: `msg_rel_${Date.now()}`,
        date: draft.currentDate,
        from: 'Departamento Jurídico',
        role: 'Contratos',
        subject: `Rescisão concluída: ${p.name}`,
        body: `O contrato de ${p.name} foi rescindido em comum acordo${severance > 0 ? ` com indenização de ${formatMoney(severance)}` : ''}. O atleta agora está livre no mercado.`,
        category: 'transferencia',
        read: false,
      });
      showToast(`${p.name} rescindiu contrato${severance > 0 ? ` (multa ${formatMoney(severance)})` : ''}.`);
    });
  };

  const handleToggleShortlist = (playerId: string) => {
    commitState((draft) => {
      if (draft.shortlist.includes(playerId)) {
        draft.shortlist = draft.shortlist.filter((id) => id !== playerId);
      } else {
        draft.shortlist.push(playerId);
      }
    });
  };

  const handleCompleteSigning = (
    playerId: string,
    fee: number,
    weeklySalary: number,
    years: number
  ) => {
    let signedName = '';
    commitState((draft) => {
      const p = draft.players[playerId];
      const userClub = draft.clubs[draft.manager.clubId];
      if (!p || !userClub || p.clubId === userClub.id) return;

      const fromClubId = p.clubId;
      if (fromClubId !== 'free_agent' && draft.clubs[fromClubId]) {
        draft.clubs[fromClubId].transferBudget += fee;
        draft.clubs[fromClubId].balance += fee;
        const oldTac = draft.tactics[fromClubId];
        if (oldTac) {
          oldTac.startingXI = oldTac.startingXI.filter((id) => id !== playerId);
          oldTac.bench = oldTac.bench.filter((id) => id !== playerId);
          if (oldTac.captainId === playerId) oldTac.captainId = oldTac.startingXI[0] || '';
          if (oldTac.penaltyTakerId === playerId) oldTac.penaltyTakerId = oldTac.startingXI[0] || '';
          if (oldTac.freeKickTakerId === playerId) oldTac.freeKickTakerId = oldTac.startingXI[0] || '';
          if (oldTac.cornerTakerId === playerId) oldTac.cornerTakerId = oldTac.startingXI[0] || '';
        }
      }

      userClub.transferBudget = Math.max(0, userClub.transferBudget - fee);
      userClub.balance -= fee;
      if (fee > 0 && draft.finances.length > 0) {
        draft.finances[draft.finances.length - 1].transfers -= fee;
        draft.finances[draft.finances.length - 1].expenses += fee;
      }

      p.clubId = userClub.id;
      p.salary = weeklySalary;
      p.contractUntil = draft.seasonYear + years;
      p.transferListed = false;
      p.morale = 88;
      draft.shortlist = draft.shortlist.filter((id) => id !== playerId);

      // Put on bench if space
      const myTac = draft.tactics[userClub.id];
      if (myTac && myTac.bench.length < 7 && !myTac.startingXI.includes(p.id)) {
        myTac.bench.push(p.id);
      }

      draft.transfers.unshift({
        id: `tr_${Date.now()}`,
        date: draft.currentDate,
        playerId: p.id,
        playerName: p.name,
        fromClubId,
        toClubId: userClub.id,
        fee,
      });

      draft.inbox.unshift({
        id: `msg_sign_${Date.now()}`,
        date: draft.currentDate,
        from: 'Diretoria de Futebol',
        role: 'Mercado da Bola',
        subject: `Contratação concluída: ${p.name}`,
        body: `${p.name} (${p.position}, ${p.age} anos) assinou contrato por ${years === 1 ? '1 temporada' : `${years} anos`}${fee > 0 ? ` por ${formatMoney(fee)}` : ' em transferência gratuita'}. O atleta já está integrado ao elenco principal.`,
        category: 'transferencia',
        read: false,
      });
      signedName = p.name;
    });
    if (signedName) showToast(`${signedName} contratado com sucesso!`);
  };

  const handleRespondBid = (msgId: string, accept: boolean) => {
    let toastMsg = '';
    commitState((draft) => {
      const msg = draft.inbox.find((m) => m.id === msgId);
      if (!msg || !msg.action || msg.action.type !== 'incoming_bid' || msg.action.status !== 'pending') return;

      const { playerId, fromClubId, amount } = msg.action;
      const p = draft.players[playerId];
      const userClub = draft.clubs[draft.manager.clubId];
      const buyer = draft.clubs[fromClubId];

      if (accept && p && userClub && buyer) {
        if (p.clubId !== userClub.id) {
          msg.action.status = 'rejected';
          toastMsg = `${p.name} não pertence mais ao elenco.`;
          return;
        }
        msg.action.status = 'accepted';
        // Reject any other pending offers for this same player
        draft.inbox.forEach((other) => {
          if (
            other.id !== msg.id &&
            other.action?.type === 'incoming_bid' &&
            other.action.status === 'pending' &&
            other.action.playerId === playerId
          ) {
            other.action.status = 'rejected';
          }
        });

        userClub.transferBudget += amount;
        userClub.balance += amount;
        if (draft.finances.length > 0) {
          draft.finances[draft.finances.length - 1].transfers += amount;
          draft.finances[draft.finances.length - 1].income += amount;
        }
        buyer.transferBudget = Math.max(0, buyer.transferBudget - amount);
        buyer.balance -= amount;
        p.clubId = buyer.id;
        p.transferListed = false;

        const myTac = draft.tactics[userClub.id];
        if (myTac) {
          myTac.startingXI = myTac.startingXI.filter((id) => id !== playerId);
          myTac.bench = myTac.bench.filter((id) => id !== playerId);
          if (myTac.captainId === playerId) myTac.captainId = myTac.startingXI[0] || '';
          if (myTac.penaltyTakerId === playerId) myTac.penaltyTakerId = myTac.startingXI[0] || '';
          if (myTac.freeKickTakerId === playerId) myTac.freeKickTakerId = myTac.startingXI[0] || '';
          if (myTac.cornerTakerId === playerId) myTac.cornerTakerId = myTac.startingXI[0] || '';
        }

        draft.transfers.unshift({
          id: `tr_sell_${Date.now()}`,
          date: draft.currentDate,
          playerId: p.id,
          playerName: p.name,
          fromClubId: userClub.id,
          toClubId: buyer.id,
          fee: amount,
        });
        toastMsg = `${p.name} vendido ao ${buyer.shortName} por ${formatMoney(amount)}.`;
      } else {
        msg.action.status = 'rejected';
        toastMsg = 'Proposta de transferência recusada.';
      }
    });
    if (toastMsg) showToast(toastMsg);
  };

  const handlePromoteYouth = (playerId: string) => {
    let promotedName = '';
    commitState((draft) => {
      const yp = draft.youthPlayers[playerId];
      if (!yp) return;
      yp.isYouth = false;
      yp.clubId = draft.manager.clubId;
      draft.players[yp.id] = yp;
      delete draft.youthPlayers[playerId];
      const myTac = draft.tactics[draft.manager.clubId];
      if (myTac && myTac.bench.length < 7 && !myTac.startingXI.includes(yp.id)) myTac.bench.push(yp.id);
      draft.inbox.forEach((m) => {
        if (m.action?.type === 'youth_intake' && m.action.playerId === playerId && m.action.status === 'pending') {
          m.action.status = 'promoted';
        }
      });
      promotedName = yp.name;
    });
    if (promotedName) showToast(`${promotedName} promovido ao elenco principal!`);
  };

  const handleDismissYouth = (playerId: string) => {
    commitState((draft) => {
      const yp = draft.youthPlayers[playerId];
      if (!yp) return;
      delete draft.youthPlayers[playerId];
      draft.inbox.forEach((m) => {
        if (m.action?.type === 'youth_intake' && m.action.playerId === playerId && m.action.status === 'pending') {
          m.action.status = 'dismissed';
        }
      });
      showToast(`${yp.name} liberado da base.`);
    });
  };

  const handleRespondYouth = (msgId: string, promote: boolean) => {
    commitState((draft) => {
      const msg = draft.inbox.find((m) => m.id === msgId);
      if (!msg || !msg.action || msg.action.type !== 'youth_intake') return;
      if (promote) {
        const yp = draft.youthPlayers[msg.action.playerId];
        if (yp) {
          yp.isYouth = false;
          draft.players[yp.id] = yp;
          delete draft.youthPlayers[yp.id];
          const myTac = draft.tactics[draft.manager.clubId];
          if (myTac && myTac.bench.length < 7 && !myTac.startingXI.includes(yp.id)) {
            myTac.bench.push(yp.id);
          }
          showToast(`${yp.name} promovido ao elenco principal!`);
        }
        msg.action.status = 'promoted';
      } else {
        msg.action.status = 'dismissed';
      }
    });
  };

  const handleStartNextSeason = () => {
    sound.playClick();
    commitState((draft) => {
      const res = startNextSeason(draft);
      showToast(res.summaryMessage);
    });
    setActiveTab('inicio');
  };

  const handleRespondNationalOffer = (msgId: string, accept: boolean) => {
    sound.playClick();
    let toastMsg = '';
    let accepted = false;
    commitState((draft) => {
      const msg = draft.inbox.find((m) => m.id === msgId);
      if (!msg || !msg.action || msg.action.type !== 'national_offer' || msg.action.status !== 'pending') return;
      if (accept) {
        acceptNationalTeamJob(draft, msg.action.nationCode);
        toastMsg = `Você agora comanda a Seleção de ${msg.action.nationName}!`;
        accepted = true;
      } else {
        msg.action.status = 'rejected';
        toastMsg = `Convite da Seleção de ${msg.action.nationName} recusado.`;
      }
    });
    if (toastMsg) showToast(toastMsg);
    if (accepted) setActiveTab('selecoes');
  };

  const handleApplyNationalVacancy = (nationCode: string) => {
    sound.playClick();
    let toastMsg = '';
    commitState((draft) => {
      const res = applyForNationalVacancy(draft, nationCode);
      toastMsg = res.msg;
    });
    if (toastMsg) showToast(toastMsg);
  };

  const handleResignNationalJob = () => {
    sound.playClick();
    let toastMsg = '';
    commitState((draft) => {
      const code = draft.international?.userNationCode;
      const name = code ? draft.international?.teams[code]?.name : '';
      resignNationalTeamJob(draft);
      toastMsg = name ? `Você deixou o comando da Seleção de ${name}.` : 'Você deixou o comando da seleção.';
    });
    if (toastMsg) showToast(toastMsg);
  };

  const handleToggleNationalCallUp = (nationCode: string, playerId: string) => {
    let toastMsg = '';
    commitState((draft) => {
      const intl = ensureInternationalState(draft);
      const team = intl.teams[nationCode];
      const p = draft.players[playerId];
      if (!team || !p) return;
      if (team.squadIds.includes(playerId)) {
        team.squadIds = team.squadIds.filter((id) => id !== playerId);
        if (intl.activeWindow && p.calledUpFor === team.name) delete p.calledUpFor;
      } else {
        if (team.squadIds.length >= 23) {
          toastMsg = 'Lista completa: máximo de 23 convocados.';
          return;
        }
        team.squadIds.push(playerId);
        if (intl.activeWindow) p.calledUpFor = team.name;
        if (p.injuryDays > 0) {
          toastMsg = `${p.name} foi convocado, mas está no DM (${p.injuryDays}d).`;
        }
      }
      team.startingXI = pickBestNationalXI(team.squadIds, draft.players);
    });
    if (toastMsg) showToast(toastMsg);
  };

  const handleAutoPickNational = (nationCode: string) => {
    sound.playClick();
    let toastMsg = '';
    commitState((draft) => {
      const intl = ensureInternationalState(draft);
      const team = intl.teams[nationCode];
      if (!team) return;
      if (intl.activeWindow) {
        team.squadIds.forEach((id) => {
          const p = draft.players[id];
          if (p?.calledUpFor === team.name) delete p.calledUpFor;
        });
      }
      const auto = autoPickNationalSquad(nationCode, draft);
      team.squadIds = auto.squadIds;
      team.startingXI = auto.startingXI;
      if (intl.activeWindow) {
        team.squadIds.forEach((id) => {
          const p = draft.players[id];
          if (p) p.calledUpFor = team.name;
        });
      }
      toastMsg = `Lista automática de ${team.squadIds.length} convocados definida.`;
    });
    if (toastMsg) showToast(toastMsg);
  };

  const handleUpdateNationalFormation = (nationCode: string, formation: FormationId) => {
    commitState((draft) => {
      const intl = ensureInternationalState(draft);
      const team = intl.teams[nationCode];
      if (!team) return;
      team.formation = formation;
      team.startingXI = pickBestNationalXI(team.squadIds, draft.players);
    });
  };

  const handleApplyVacancy = (vacancyId: string) => {
    sound.playClick();
    commitState((draft) => {
      const res = applyForVacancy(draft, vacancyId);
      showToast(res.msg);
    });
  };

  const handleSignClub = (clubId: string, weeklySalary: number, years: number) => {
    sound.playClick();
    commitState((draft) => {
      if (hireUserAtClub(draft, clubId, weeklySalary, years)) {
        const name = draft.clubs[clubId]?.shortName || clubId;
        showToast(`Contrato assinado! Você é o novo técnico do ${name}.`);
        setActiveTab('inicio');
      }
    });
  };

  const handleResignClub = () => {
    sound.playClick();
    commitState((draft) => {
      const oldName = draft.clubs[draft.manager.clubId]?.shortName || '';
      resignUserClub(draft);
      showToast(`Você pediu demissão do ${oldName} e está livre no mercado.`);
    });
  };

  const handleRespondClubOffer = (msgId: string, accept: boolean) => {
    sound.playClick();
    commitState((draft) => {
      const msg = draft.inbox.find((m) => m.id === msgId);
      if (!msg || !msg.action || msg.action.type !== 'club_offer' || msg.action.status !== 'pending') return;
      if (accept) {
        const { clubId, clubName, weeklySalary, years } = msg.action;
        hireUserAtClub(draft, clubId, weeklySalary, years);
        showToast(`Bem-vindo ao ${clubName}!`);
        setActiveTab('inicio');
      } else {
        msg.action.status = 'rejected';
        showToast(`Proposta do ${msg.action.clubName} recusada.`);
      }
    });
  };

  // Career Setup screen
  if (!gameState) {
    return (
      <>
        <CareerSetup
          hasSavedCareer={Boolean(savedSnapshot)}
          savedClubId={savedSnapshot?.manager.clubId}
          savedClubName={savedSnapshot ? savedSnapshot.clubs[savedSnapshot.manager.clubId]?.shortName : undefined}
          savedManagerName={savedSnapshot?.manager.name}
          savedDate={savedSnapshot?.currentDate}
          savedSeasonYear={savedSnapshot?.seasonYear}
          onContinueCareer={handleContinueCareer}
          onDeleteSavedCareer={handleDeleteSavedCareer}
          onStartCareer={handleStartCareer}
        />
        {showSplash && (
          <SplashIntro
            clubCount={INITIAL_CLUBS.length}
            countryCount={ALL_DATABASE_COUNTRIES.length}
            onComplete={() => setShowSplash(false)}
          />
        )}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 bg-[#121e33] border border-emerald-500/50 text-xs font-medium text-emerald-200 rounded-md shadow-xl">
            {toast}
          </div>
        )}
      </>
    );
  }

  const userClub = gameState.clubs[gameState.manager.clubId];
  const isUnemployed = Boolean(gameState.jobMarket?.isUnemployed);
  const nextFixture = getNextUserFixture(gameState);
  const unreadCount = gameState.inbox.filter((m) => !m.read).length;

  // Live player reference for modal freshness
  const liveSelectedPlayer = selectedPlayer
    ? gameState.players[selectedPlayer.id] || gameState.youthPlayers[selectedPlayer.id] || selectedPlayer
    : null;

  return (
    <div className="min-h-screen w-full bg-[#080d17] text-slate-100 flex">
      <Sidebar
        club={userClub}
        manager={gameState.manager}
        activeTab={activeTab}
        unreadCount={unreadCount}
        isUnemployed={isUnemployed}
        onSelectTab={(tab) => {
          sound.playClick();
          setActiveTab(tab);
        }}
        onSaveGame={() => {
          saveGameState(gameState);
          showToast('Carreira salva com sucesso.');
        }}
        onExitToMenu={() => setGameState(null)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          activeTab={activeTab}
          currentDate={gameState.currentDate}
          club={userClub}
          nextFixture={nextFixture}
          muted={muted}
          isUnemployed={isUnemployed}
          onToggleMute={() => setMuted(!muted)}
          onAdvanceDay={handleAdvanceDay}
          onAdvanceToEvent={handleAdvanceToEvent}
          onPlayMatch={(f) => setActiveMatch(f)}
        />

        <main className="flex-1 p-6 max-w-[1440px] w-full mx-auto">
          {activeTab === 'inicio' && (
            <DashboardView
              state={gameState}
              nextFixture={nextFixture}
              onPlayMatch={(f) => setActiveMatch(f)}
              onAdvanceDay={handleAdvanceDay}
              onAdvanceToEvent={handleAdvanceToEvent}
              onNavigate={setActiveTab}
              onMarkRead={(id) =>
                commitState((draft) => {
                  const m = draft.inbox.find((x) => x.id === id);
                  if (m) m.read = true;
                })
              }
              onMarkAllRead={() =>
                commitState((draft) => {
                  draft.inbox.forEach((m) => {
                    m.read = true;
                  });
                })
              }
              onRespondBid={handleRespondBid}
              onRespondYouth={handleRespondYouth}
              onRespondNationalOffer={handleRespondNationalOffer}
              onRespondClubOffer={handleRespondClubOffer}
              onOpenPressConference={handleOpenPressConference}
            />
          )}

          {activeTab === 'elenco' && (
            <SquadView state={gameState} onSelectPlayer={(p) => setSelectedPlayer(p)} />
          )}

          {activeTab === 'taticas' && (
            <TacticsView
              state={gameState}
              onUpdateTactics={(next: TacticsConfig) =>
                commitState((draft) => {
                  draft.tactics[draft.manager.clubId] = next;
                })
              }
              onSelectPlayer={(p) => setSelectedPlayer(p)}
            />
          )}

          {activeTab === 'calendario' && (
            <CalendarView
              state={gameState}
              onPlayMatch={(f) => setActiveMatch(f)}
              onScheduleFriendly={(opponentClubId) => {
                sound.playClick();
                commitState((draft) => {
                  const userClubId = draft.manager.clubId;
                  const opp = draft.clubs[opponentClubId];
                  if (!opp) return;
                  const d = new Date(`${draft.currentDate}T12:00:00`);
                  let dateStr = '';
                  for (let offset = 1; offset <= 14; offset++) {
                    const cand = new Date(d);
                    cand.setDate(d.getDate() + offset);
                    const iso = cand.toISOString().slice(0, 10);
                    const busyDay = draft.fixtures.some(
                      (f) => !f.played && f.date === iso && (f.homeClubId === userClubId || f.awayClubId === userClubId)
                    );
                    if (!busyDay) {
                      dateStr = iso;
                      break;
                    }
                  }
                  if (!dateStr) {
                    const fallback = new Date(d);
                    fallback.setDate(d.getDate() + 1);
                    dateStr = fallback.toISOString().slice(0, 10);
                  }
                  draft.fixtures.push({
                    id: `fx_friend_${Date.now()}`,
                    competition: 'amistoso',
                    stage: 'league',
                    round: 1,
                    roundLabel: 'Amistoso',
                    date: dateStr,
                    homeClubId: userClubId,
                    awayClubId: opponentClubId,
                    played: false,
                  });
                  const dateBr = dateStr.split('-').reverse().join('/');
                  draft.inbox.unshift({
                    id: `msg_friend_${Date.now()}`,
                    date: draft.currentDate,
                    from: 'Departamento Técnico',
                    role: 'Agenda',
                    subject: `Amistoso confirmado contra o ${opp.shortName}`,
                    body: `O amistoso preparatório contra o ${opp.name} foi marcado para ${dateBr}. O resultado não afeta a confiança da diretoria.`,
                    category: 'competicao',
                    read: false,
                  });
                  showToast(`Amistoso agendado contra o ${opp.shortName} para ${dateBr}!`);
                });
              }}
            />
          )}

          {activeTab === 'transferencias' && (
            <TransfersView
              state={gameState}
              onSelectPlayer={(p) => setSelectedPlayer(p)}
              onToggleShortlist={handleToggleShortlist}
              onCompleteSigning={handleCompleteSigning}
              initialOfferPlayer={offerPlayer}
              onClearInitialOffer={() => setOfferPlayer(null)}
            />
          )}

          {activeTab === 'olheiros' && (
            <ScoutingView
              state={gameState}
              onToggleScout={(scoutId) =>
                commitState((draft) => {
                  const sc = draft.scouts.find((s) => s.id === scoutId);
                  if (sc) sc.active = !sc.active;
                })
              }
              onChangeScoutRegion={(scoutId, region) => {
                const labels: Record<'america_sul' | 'europa' | 'sub21_global', string> = {
                  america_sul: 'América do Sul & Brasil',
                  europa: 'Grandes Ligas da Europa',
                  sub21_global: 'Joias Sub-21 (Wonderkids)',
                };
                commitState((draft) => {
                  const sc = draft.scouts.find((s) => s.id === scoutId);
                  if (!sc || sc.region === region) return;
                  sc.region = region;
                  sc.label = labels[region];
                  sc.progress = 0;
                  sc.active = true;
                });
                showToast(`Olheiro realocado para: ${labels[region]}.`);
              }}
              onToggleShortlist={handleToggleShortlist}
              onOpenOffer={(p) => {
                setOfferPlayer(p);
                setActiveTab('transferencias');
              }}
              onSelectPlayer={(p) => setSelectedPlayer(p)}
            />
          )}

          {activeTab === 'treinamento' && (
            <TrainingView
              state={gameState}
              onUpdateTraining={(next: TrainingConfig) =>
                commitState((draft) => {
                  draft.training = next;
                })
              }
              onSetPlayerFocus={handleSetPlayerFocus}
              onSelectPlayer={(p) => setSelectedPlayer(p)}
            />
          )}

          {activeTab === 'competicoes' && (
            <CompetitionsView state={gameState} onStartNextSeason={handleStartNextSeason} />
          )}

          {activeTab === 'financas' && (
            <FinancesView
              state={gameState}
              onAdjustBudget={(tb, wb) =>
                commitState((draft) => {
                  const c = draft.clubs[draft.manager.clubId];
                  c.transferBudget = tb;
                  c.wageBudget = wb;
                })
              }
              onBoardRequest={handleBoardRequest}
            />
          )}

          {activeTab === 'base' && (
            <YouthAcademyView
              state={gameState}
              onPromoteYouth={handlePromoteYouth}
              onDismissYouth={handleDismissYouth}
              onSelectPlayer={(p) => setSelectedPlayer(p)}
              onSetYouthFocus={(playerId, focus) => {
                commitState((draft) => {
                  const yp = draft.youthPlayers[playerId];
                  if (yp) yp.individualFocus = focus;
                });
              }}
            />
          )}

          {activeTab === 'selecoes' && (
            <NationalTeamsView
              state={gameState}
              onApplyVacancy={handleApplyNationalVacancy}
              onResignJob={handleResignNationalJob}
              onToggleCallUp={handleToggleNationalCallUp}
              onAutoPick={handleAutoPickNational}
              onUpdateFormation={handleUpdateNationalFormation}
              onNavigateInbox={setActiveTab}
              onSelectPlayer={(p) => setSelectedPlayer(p)}
            />
          )}

          {activeTab === 'empregos' && (
            <JobMarketView
              state={gameState}
              onApplyVacancy={handleApplyVacancy}
              onSignClub={handleSignClub}
              onResignClub={handleResignClub}
            />
          )}

          {activeTab === 'online' && (
            <ErrorBoundary>
              <OnlineView state={gameState} />
            </ErrorBoundary>
          )}
        </main>
      </div>

      {/* Live 2D Match Engine Overlay */}
      {activeMatch && (
        <MatchDayView
          fixture={activeMatch}
          state={gameState}
          onMatchFinished={handleMatchFinished}
        />
      )}

      {/* Player Profile Modal */}
      {liveSelectedPlayer && (
        <PlayerModal
          player={liveSelectedPlayer}
          club={gameState.clubs[liveSelectedPlayer.clubId]}
          seasonYear={gameState.seasonYear}
          isOwnPlayer={liveSelectedPlayer.clubId === userClub.id}
          isShortlisted={gameState.shortlist.includes(liveSelectedPlayer.id)}
          onClose={() => setSelectedPlayer(null)}
          onRenewContract={handleRenewContract}
          onToggleTransferList={handleToggleTransferList}
          onPraise={handlePraisePlayer}
          onCriticize={handleCriticizePlayer}
          onPromisePlayingTime={handlePromisePlayingTime}
          onOfferToClubs={handleOfferToClubs}
          onSetFocus={handleSetPlayerFocus}
          onRelease={handleReleasePlayer}
          onToggleShortlist={handleToggleShortlist}
          onOpenOffer={(p) => {
            setSelectedPlayer(null);
            setOfferPlayer(p);
            setActiveTab('transferencias');
          }}
        />
      )}

      {/* Interactive Press Conference Modal */}
      {showPressConf && (
        <PressConferenceModal
          state={gameState}
          club={userClub}
          onComplete={handleCompletePressConference}
          onClose={() => setShowPressConf(false)}
        />
      )}

      {/* Transient toast notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 bg-[#121e33] border border-emerald-500/50 text-xs font-medium text-emerald-200 rounded-md shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
