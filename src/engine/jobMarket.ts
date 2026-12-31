import { Club, JobMarketState, JobVacancy, SaveState } from '../types/fm';
import { formatMoney } from './attributes';

const COACH_NAMES: Record<string, string[]> = {
  Brasil: [
    'Tite',
    'Mano Menezes',
    'Cuca',
    'Renato Gaúcho',
    'Odair Hellmann',
    'Roger Machado',
    'Vojvoda',
    'Fernando Diniz',
    'Lisca',
    'Eduardo Coudet',
    'Thiago Carpini',
    'Claudio Tencati',
    'Fábio Carille',
    'Jair Ventura',
    'Guto Ferreira',
  ],
  Argentina: [
    'Diego Martínez',
    'Kily González',
    'Eduardo Domínguez',
    'Frank Kudelka',
    'Gabriel Milito',
    'Gustavo Quinteros',
    'Rubén Darío Insúa',
    'Néstor Gorosito',
    'Sebastián Domínguez',
    'Lucas Pusineri',
  ],
  Inglaterra: [
    'Graham Potter',
    'Gary O’Neil',
    'Russell Martin',
    'Steve Cooper',
    'Michael Carrick',
    'Sean Dyche',
    'Frank Lampard',
    'Scott Parker',
    'Rob Edwards',
  ],
  Espanha: [
    'Quique Sánchez Flores',
    'Xavi García Pimienta',
    'José Bordalás',
    'Imanol Alguacil',
    'Julen Lopetegui',
    'Raúl González',
    'Francisco',
    'Míchel',
  ],
  Itália: [
    'Massimiliano Allegri',
    'Stefano Pioli',
    'Maurizio Sarri',
    'Ivan Jurić',
    'Alberto Gilardino',
    'Roberto D’Aversa',
    'Eusebio Di Francesco',
    'Paulo Sousa',
  ],
  Alemanha: [
    'Niko Kovač',
    'Urs Fischer',
    'Roger Schmidt',
    'Steffen Baumgart',
    'Pellegrino Matarazzo',
    'Edin Terzić',
    'Bo Svensson',
  ],
  França: [
    'Bruno Génésio',
    'Christophe Galtier',
    'Will Still',
    'Antoine Kombouaré',
    'Franck Haise',
    'Régis Le Bris',
    'Philippe Montanier',
  ],
  default: [
    'Héctor Cúper',
    'Ricardo Zielinski',
    'Guillermo Farré',
    'Jorge Almirón',
    'Martín Anselmi',
    'Alfredo Arias',
    'Pablo Repetto',
    'Álvaro Gutiérrez',
    'Julio Vaccari',
  ],
};

function pickCoachName(country: string): string {
  const pool = COACH_NAMES[country] || COACH_NAMES.default;
  return pool[Math.floor(Math.random() * pool.length)];
}

function addDaysIso(isoDate: string, days: number): string {
  const d = new Date(isoDate + 'T12:00:00');
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function estimateManagerSalary(reputation: number): number {
  const base = 3_000 + Math.pow(Math.max(15, reputation) / 10, 2.35) * 450;
  return Math.round(base / 500) * 500;
}

export function getBoardStatus(
  confidence: number
): JobMarketState['boardStatus'] {
  if (confidence >= 70) return 'seguro';
  if (confidence >= 48) return 'estavel';
  if (confidence >= 30) return 'pressionado';
  if (confidence >= 15) return 'critico';
  return 'demitido';
}

export function getBoardStatusLabel(
  status: JobMarketState['boardStatus']
): string {
  switch (status) {
    case 'seguro':
      return 'Seguro';
    case 'estavel':
      return 'Estável';
    case 'pressionado':
      return 'Pressionado';
    case 'critico':
      return 'Por um fio';
    case 'demitido':
      return 'Demitido';
  }
}

function createVacancy(
  club: Club,
  date: string,
  reason: JobVacancy['reason']
): JobVacancy {
  const pressure: JobVacancy['pressure'] =
    club.reputation >= 80 ? 'Alta' : club.reputation >= 58 ? 'Média' : 'Baixa';
  return {
    id: `vac_${club.id}_${date}_${Math.floor(Math.random() * 999)}`,
    clubId: club.id,
    reason,
    openedDate: date,
    previousCoach: pickCoachName(club.country),
    weeklySalary: estimateManagerSalary(club.reputation),
    pressure,
    applied: false,
  };
}

export function ensureJobMarketState(state: SaveState): JobMarketState {
  if (state.jobMarket && Array.isArray(state.jobMarket.vacancies)) {
    return state.jobMarket;
  }

  const userClub = state.clubs[state.manager.clubId];
  const allOthers = Object.values(state.clubs).filter(
    (c) => c.id !== state.manager.clubId
  );

  // Pick a varied set of 8 initial vacancies across active countries
  const shuffled = [...allOthers].sort(() => Math.random() - 0.5);
  const picked: Club[] = [];
  const usedCountries = new Set<string>();
  for (const c of shuffled) {
    if (picked.length >= 8) break;
    if (picked.length < 4 && usedCountries.has(c.country)) continue;
    picked.push(c);
    usedCountries.add(c.country);
  }

  const reasons: JobVacancy['reason'][] = [
    'demissao',
    'cargo_aberto',
    'transferencia',
    'aposentadoria',
  ];
  const vacancies = picked.map((c, idx) =>
    createVacancy(c, state.currentDate, reasons[idx % reasons.length])
  );

  const carousel = vacancies.slice(0, 4).map((v) => {
    const c = state.clubs[v.clubId];
    return {
      id: `car_init_${v.clubId}`,
      date: state.currentDate,
      clubId: v.clubId,
      clubName: c?.shortName || v.clubId,
      type: 'demissao' as const,
      coachName: v.previousCoach,
      detail:
        v.reason === 'aposentadoria'
          ? 'Encerrou o ciclo e deixou o comando técnico vago.'
          : v.reason === 'transferencia'
          ? 'Aceitou proposta de outro clube e liberou a vaga.'
          : 'Demitido após avaliação negativa da diretoria.',
    };
  });

  const jm: JobMarketState = {
    vacancies,
    history: userClub
      ? [
          {
            clubId: userClub.id,
            clubName: userClub.shortName,
            startDate: state.currentDate,
            played: state.careerStats.played,
            won: state.careerStats.won,
            drawn: state.careerStats.drawn,
            lost: state.careerStats.lost,
            reason: 'atual',
          },
        ]
      : [],
    carousel,
    isUnemployed: false,
    lastEvaluatedDate: state.currentDate,
    boardStatus: getBoardStatus(userClub?.boardConfidence ?? 75),
    ultimatumSent: false,
    userSalary: estimateManagerSalary(userClub?.reputation ?? 60),
    userContractUntil: state.seasonYear + 2,
  };
  state.jobMarket = jm;
  return jm;
}

function sendClubOfferMessage(
  state: SaveState,
  club: Club,
  weeklySalary: number,
  years: number,
  isHeadhunt: boolean
): void {
  state.inbox.unshift({
    id: `msg_club_offer_${club.id}_${state.currentDate}_${Date.now()}`,
    date: state.currentDate,
    from: `Diretoria — ${club.name}`,
    role: 'Proposta Oficial de Técnico',
    subject: isHeadhunt
      ? `Convite: ${club.shortName} quer você como treinador`
      : `Oferta de contrato: ${club.shortName}`,
    body: `${
      isHeadhunt
        ? `A direção do ${club.name} está impressionada com o seu desempenho e decidiu fazer uma proposta direta para você assumir o comando técnico.`
        : `Após analisar sua candidatura e seu histórico, a diretoria do ${club.name} aprovou sua contratação como treinador principal.`
    }\n\nSalário semanal: ${formatMoney(weeklySalary)}\nDuração: ${years} anos\nOrçamento de transferências: ${formatMoney(club.transferBudget)}\nObjetivo: ${club.objective}.`,
    category: 'diretoria',
    read: false,
    important: true,
    action: {
      type: 'club_offer',
      clubId: club.id,
      clubName: club.shortName,
      weeklySalary,
      years,
      transferBudget: club.transferBudget,
      status: 'pending',
    },
  });
}

export function sackUserManager(state: SaveState, customReason?: string): void {
  const jm = ensureJobMarketState(state);
  const oldClub = state.clubs[state.manager.clubId];
  if (!oldClub) return;

  // Close current history entry
  const curEntry = jm.history.find((h) => !h.endDate);
  if (curEntry) {
    curEntry.endDate = state.currentDate;
    curEntry.reason = 'demitido';
  }

  // Open vacancy at the club the user left & log carousel
  const newCoach = pickCoachName(oldClub.country);
  jm.carousel.unshift({
    id: `car_sack_user_${Date.now()}`,
    date: state.currentDate,
    clubId: oldClub.id,
    clubName: oldClub.shortName,
    type: 'demissao',
    coachName: state.manager.name,
    detail: customReason || 'Demitido pela diretoria devido aos maus resultados.',
  });
  jm.carousel.unshift({
    id: `car_rep_user_${Date.now() + 1}`,
    date: state.currentDate,
    clubId: oldClub.id,
    clubName: oldClub.shortName,
    type: 'contratacao',
    coachName: newCoach,
    detail: 'Assume interinamente após a saída do antigo treinador.',
  });
  if (jm.carousel.length > 35) jm.carousel = jm.carousel.slice(0, 35);

  jm.isUnemployed = true;
  jm.boardStatus = 'demitido';
  jm.ultimatumSent = false;
  state.manager.reputation = Math.max(20, state.manager.reputation - 8);
  oldClub.boardConfidence = 68;

  state.inbox.unshift({
    id: `msg_sacked_${oldClub.id}_${state.currentDate}`,
    date: state.currentDate,
    from: `Conselho — ${oldClub.name}`,
    role: 'Comunicado Oficial',
    subject: `DEMISSÃO: Você foi desligado do comando do ${oldClub.shortName}`,
    body: `A diretoria do ${oldClub.name} decidiu encerrar seu vínculo com o clube imediatamente.\n\n${
      customReason ||
      'A sequência de resultados abaixo do esperado comprometeu os objetivos da temporada.'
    }\n\nVocê agora está livre no mercado. Acesse a aba Empregos para se candidatar a novas vagas ou aguarde propostas de outros clubes.`,
    category: 'diretoria',
    read: false,
    important: true,
  });

  // Immediately generate 2 welcoming proposals from comparable/smaller clubs so user is never stuck
  const candidates = Object.values(state.clubs)
    .filter((c) => c.id !== oldClub.id && c.reputation <= Math.max(65, state.manager.reputation + 8))
    .sort(() => Math.random() - 0.5)
    .slice(0, 2);

  candidates.forEach((c) => {
    if (!jm.vacancies.some((v) => v.clubId === c.id)) {
      jm.vacancies.unshift(createVacancy(c, state.currentDate, 'cargo_aberto'));
    }
    sendClubOfferMessage(state, c, estimateManagerSalary(c.reputation), 2, true);
  });
}

export function resignUserClub(state: SaveState): void {
  const jm = ensureJobMarketState(state);
  const oldClub = state.clubs[state.manager.clubId];
  if (!oldClub || jm.isUnemployed) return;

  const curEntry = jm.history.find((h) => !h.endDate);
  if (curEntry) {
    curEntry.endDate = state.currentDate;
    curEntry.reason = 'pediu_demissao';
  }

  jm.vacancies.unshift(createVacancy(oldClub, state.currentDate, 'cargo_aberto'));
  jm.carousel.unshift({
    id: `car_resign_${Date.now()}`,
    date: state.currentDate,
    clubId: oldClub.id,
    clubName: oldClub.shortName,
    type: 'demissao',
    coachName: state.manager.name,
    detail: 'Pediu demissão e deixou o comando técnico livre no mercado.',
  });
  if (jm.carousel.length > 35) jm.carousel = jm.carousel.slice(0, 35);

  jm.isUnemployed = true;
  jm.boardStatus = 'seguro';
  jm.ultimatumSent = false;

  state.inbox.unshift({
    id: `msg_resign_${oldClub.id}_${state.currentDate}`,
    date: state.currentDate,
    from: `Conselho — ${oldClub.name}`,
    role: 'Comunicado Oficial',
    subject: `Pedido de demissão aceito: saída do ${oldClub.shortName}`,
    body: `A diretoria aceitou o seu pedido de demissão do ${oldClub.name}. Agradecemos pelos serviços prestados e desejamos sucesso no próximo desafio.\n\nAcesse a aba Empregos para buscar um novo clube.`,
    category: 'diretoria',
    read: false,
    important: true,
  });
}

export function evaluateUserBoardConfidence(
  state: SaveState,
  result: 'win' | 'draw' | 'loss',
  oppReputation: number
): void {
  const jm = ensureJobMarketState(state);
  const club = state.clubs[state.manager.clubId];
  if (!club || jm.isUnemployed) return;

  // Update active club history
  const curEntry = jm.history.find((h) => !h.endDate);
  if (curEntry) {
    curEntry.played += 1;
    if (result === 'win') curEntry.won += 1;
    else if (result === 'draw') curEntry.drawn += 1;
    else curEntry.lost += 1;
  }

  const repDiff = club.reputation - oppReputation; // positive = we are stronger
  let boardDelta = 0;
  let fanDelta = 0;

  if (result === 'win') {
    boardDelta = repDiff < -10 ? 7 : repDiff < 5 ? 5 : 4;
    fanDelta = 5;
    state.manager.reputation = Math.min(99, state.manager.reputation + (repDiff < -10 ? 2 : 1));
  } else if (result === 'draw') {
    boardDelta = repDiff > 15 ? -3 : repDiff < -10 ? 2 : 0;
    fanDelta = repDiff > 15 ? -3 : 1;
  } else {
    boardDelta = repDiff > 12 ? -9 : repDiff > -8 ? -6 : -4;
    fanDelta = repDiff > 12 ? -9 : -6;
  }

  club.boardConfidence = Math.max(0, Math.min(100, club.boardConfidence + boardDelta));
  club.fanConfidence = Math.max(0, Math.min(100, club.fanConfidence + fanDelta));
  jm.boardStatus = getBoardStatus(club.boardConfidence);

  if (club.boardConfidence <= 12) {
    sackUserManager(state);
    return;
  }

  if (club.boardConfidence < 24 && !jm.ultimatumSent) {
    jm.ultimatumSent = true;
    state.inbox.unshift({
      id: `msg_ultimatum_${club.id}_${state.currentDate}`,
      date: state.currentDate,
      from: `Presidente — ${club.name}`,
      role: 'Ultimato da Diretoria',
      subject: `ULTIMATO: seu cargo no ${club.shortName} está em risco`,
      body: `A confiança da diretoria caiu para ${club.boardConfidence}%. A paciência da diretoria e da torcida chegou ao limite.\n\nExigimos uma reação imediata nos próximos jogos, caso contrário seremos forçados a buscar um novo comando técnico.`,
      category: 'diretoria',
      read: false,
      important: true,
    });
  } else if (club.boardConfidence >= 48 && jm.ultimatumSent) {
    jm.ultimatumSent = false;
    state.inbox.unshift({
      id: `msg_relief_${club.id}_${state.currentDate}`,
      date: state.currentDate,
      from: `Presidente — ${club.name}`,
      role: 'Apoio da Diretoria',
      subject: `Confiança recuperada no ${club.shortName}`,
      body: `Os últimos resultados devolveram tranquilidade ao vestiário e à diretoria (confiança em ${club.boardConfidence}%). Continue o bom trabalho!`,
      category: 'diretoria',
      read: false,
    });
  }
}

export function applyForVacancy(
  state: SaveState,
  vacancyId: string
): { ok: boolean; msg: string } {
  const jm = ensureJobMarketState(state);
  const vac = jm.vacancies.find((v) => v.id === vacancyId);
  if (!vac) return { ok: false, msg: 'Vaga não encontrada.' };
  if (vac.applied) return { ok: false, msg: 'Você já se candidatou a esta vaga.' };

  const club = state.clubs[vac.clubId];
  vac.applied = true;
  vac.interviewDecision = 'pending';
  vac.decisionDate = addDaysIso(state.currentDate, 2 + Math.floor(Math.random() * 2));

  state.inbox.unshift({
    id: `msg_app_${vac.id}`,
    date: state.currentDate,
    from: `RH — ${club?.name || vac.clubId}`,
    role: 'Candidatura Recebida',
    subject: `Candidatura confirmada: ${club?.shortName || vac.clubId}`,
    body: `Recebemos o seu currículo para o cargo de treinador do ${club?.name || vac.clubId}.\nNossa diretoria avaliará seu histórico e responderá em poucos dias (até ${vac.decisionDate.split('-').reverse().join('/')}).`,
    category: 'diretoria',
    read: false,
  });

  return { ok: true, msg: `Candidatura enviada ao ${club?.shortName || vac.clubId}!` };
}

export function hireUserAtClub(
  state: SaveState,
  clubId: string,
  weeklySalary: number,
  years: number
): boolean {
  const jm = ensureJobMarketState(state);
  const newClub = state.clubs[clubId];
  if (!newClub) return false;

  const oldClubId = state.manager.clubId;
  const oldClub = state.clubs[oldClubId];

  // Close previous history entry
  const curEntry = jm.history.find((h) => !h.endDate);
  if (curEntry) {
    curEntry.endDate = state.currentDate;
    curEntry.reason = jm.isUnemployed ? curEntry.reason || 'demitido' : 'transferencia';
  }

  // If moving directly from another club, leave a carousel note
  if (!jm.isUnemployed && oldClub && oldClub.id !== clubId) {
    jm.vacancies.unshift(createVacancy(oldClub, state.currentDate, 'transferencia'));
    jm.carousel.unshift({
      id: `car_leave_${oldClub.id}_${Date.now()}`,
      date: state.currentDate,
      clubId: oldClub.id,
      clubName: oldClub.shortName,
      type: 'demissao',
      coachName: state.manager.name,
      detail: `Deixou o clube para assumir o ${newClub.shortName}.`,
    });
  }

  state.manager.clubId = clubId;
  jm.isUnemployed = false;
  jm.ultimatumSent = false;
  jm.userSalary = weeklySalary;
  jm.userContractUntil = state.seasonYear + years;
  newClub.boardConfidence = 74;
  newClub.fanConfidence = 72;
  jm.boardStatus = 'seguro';

  jm.history.unshift({
    clubId: newClub.id,
    clubName: newClub.shortName,
    startDate: state.currentDate,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    reason: 'atual',
  });

  jm.vacancies = jm.vacancies.filter((v) => v.clubId !== clubId);

  jm.carousel.unshift({
    id: `car_hire_user_${clubId}_${Date.now()}`,
    date: state.currentDate,
    clubId: newClub.id,
    clubName: newClub.shortName,
    type: 'contratacao',
    coachName: state.manager.name,
    detail: `Assinou contrato de ${years} anos (${formatMoney(weeklySalary)}/sem).`,
  });
  if (jm.carousel.length > 35) jm.carousel = jm.carousel.slice(0, 35);

  // Resolve pending club offers
  state.inbox.forEach((m) => {
    if (m.action?.type === 'club_offer' && m.action.status === 'pending') {
      m.action.status = m.action.clubId === clubId ? 'accepted' : 'rejected';
    }
  });

  state.inbox.unshift({
    id: `msg_hire_welcome_${clubId}_${Date.now()}`,
    date: state.currentDate,
    from: `Presidente — ${newClub.name}`,
    role: 'Apresentação Oficial',
    subject: `Bem-vindo ao ${newClub.shortName}, ${state.manager.name}!`,
    body: `É oficial: você é o novo treinador do ${newClub.name}.\n\nContrato: ${years} anos · Salário: ${formatMoney(weeklySalary)}/sem\nObjetivo da diretoria: ${newClub.objective}\nOrçamento de transferências: ${formatMoney(newClub.transferBudget)}\n\nBoa sorte no ${newClub.stadium}!`,
    category: 'diretoria',
    read: false,
    important: true,
  });

  return true;
}

export function advanceJobMarketDay(state: SaveState): number {
  const jm = ensureJobMarketState(state);
  let msgs = 0;
  const date = state.currentDate;

  // 1) Resolve pending user job applications
  for (const vac of jm.vacancies) {
    if (
      vac.applied &&
      vac.interviewDecision === 'pending' &&
      vac.decisionDate &&
      vac.decisionDate <= date
    ) {
      const club = state.clubs[vac.clubId];
      if (!club) continue;
      const winRate =
        state.careerStats.played > 0
          ? state.careerStats.won / state.careerStats.played
          : 0.5;
      const repGap = state.manager.reputation - club.reputation;
      let chance = 0.55 + repGap * 0.015 + (winRate - 0.45) * 0.5;
      if (jm.isUnemployed && club.reputation <= state.manager.reputation + 10) {
        chance += 0.25;
      }
      chance = Math.max(0.2, Math.min(0.95, chance));

      if (Math.random() < chance) {
        vac.interviewDecision = 'offered';
        sendClubOfferMessage(state, club, vac.weeklySalary, 2, false);
        msgs++;
      } else {
        vac.interviewDecision = 'rejected';
        state.inbox.unshift({
          id: `msg_rej_${vac.id}_${date}`,
          date,
          from: `RH — ${club.name}`,
          role: 'Processo Seletivo',
          subject: `Vaga encerrada: ${club.shortName}`,
          body: `Agradecemos pelo interesse no cargo de treinador do ${club.name}. Desta vez, a diretoria optou por outro perfil para comandar a equipe.`,
          category: 'diretoria',
          read: false,
        });
        msgs++;
      }
    }
  }

  // 2) Weekly AI Coach Carousel (Sundays)
  const dayOfWeek = new Date(date + 'T12:00:00').getDay();
  if (dayOfWeek === 0 && jm.lastEvaluatedDate !== date) {
    jm.lastEvaluatedDate = date;

    // Fill older unapplied vacancies with AI coaches
    const toFill = jm.vacancies.filter(
      (v) =>
        !v.applied &&
        addDaysIso(v.openedDate, 14) <= date
    );
    toFill.slice(0, 2).forEach((v) => {
      const club = state.clubs[v.clubId];
      if (!club) return;
      const newCoach = pickCoachName(club.country);
      jm.carousel.unshift({
        id: `car_ai_hire_${v.clubId}_${date}`,
        date,
        clubId: v.clubId,
        clubName: club.shortName,
        type: 'contratacao',
        coachName: newCoach,
        detail: 'Contratado após processo seletivo da diretoria.',
      });
      jm.vacancies = jm.vacancies.filter((x) => x.id !== v.id);
    });

    // Randomly sack 1–2 struggling AI coaches to keep market fresh
    if (jm.vacancies.length < 14 && Math.random() < 0.55) {
      const pool = Object.values(state.clubs).filter(
        (c) =>
          c.id !== state.manager.clubId &&
          !jm.vacancies.some((v) => v.clubId === c.id)
      );
      if (pool.length > 0) {
        const club = pool[Math.floor(Math.random() * pool.length)];
        const v = createVacancy(club, date, 'demissao');
        jm.vacancies.unshift(v);
        jm.carousel.unshift({
          id: `car_ai_sack_${club.id}_${date}`,
          date,
          clubId: club.id,
          clubName: club.shortName,
          type: 'demissao',
          coachName: v.previousCoach,
          detail: 'Demitido após sequência irregular na temporada.',
        });
      }
    }

    if (jm.carousel.length > 35) jm.carousel = jm.carousel.slice(0, 35);

    // 3) Organic headhunting offer for high-performing user
    const winRate =
      state.careerStats.played > 0
        ? state.careerStats.won / state.careerStats.played
        : 0;
    const hasPendingOffer = state.inbox.some(
      (m) => m.action?.type === 'club_offer' && m.action.status === 'pending'
    );
    if (
      !jm.isUnemployed &&
      !hasPendingOffer &&
      state.careerStats.played >= 5 &&
      winRate >= 0.55 &&
      Math.random() < 0.14
    ) {
      const curRep = state.clubs[state.manager.clubId]?.reputation ?? 60;
      const targets = Object.values(state.clubs).filter(
        (c) =>
          c.id !== state.manager.clubId &&
          c.reputation >= curRep - 5 &&
          c.reputation <= curRep + 18
      );
      if (targets.length > 0) {
        const club = targets[Math.floor(Math.random() * targets.length)];
        sendClubOfferMessage(state, club, estimateManagerSalary(club.reputation), 2, true);
        msgs++;
      }
    }
  }

  return msgs;
}
