import { User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Unsubscribe,
  where,
  writeBatch,
  Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { Club, FormationId, Mentality, SaveState } from '../types/fm';
import { getTeamStrength } from './season';

export interface OnlineProfile {
  userId: string;
  displayName: string;
  favoriteClubId: string;
  favoriteClubName: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
  trophies: number;
  isPublicLeaderboard: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface OnlineRoom {
  roomId: string;
  name: string;
  hostUid: string;
  status: 'lobby' | 'active' | 'finished';
  maxPlayers: number;
  memberCount: number;
  currentRound: number;
  isPublic: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface RoomMember {
  uid: string;
  roomId: string;
  displayName: string;
  clubId: string;
  clubName: string;
  clubAbbr: string;
  clubColor: string;
  formation: FormationId;
  mentality: Mentality;
  teamStrength: number;
  ready: boolean;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
  joinedAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface RoomMatch {
  id: string;
  roomId: string;
  round: number;
  homeUid: string;
  awayUid: string;
  homeClubId: string;
  awayClubId: string;
  homeClubName: string;
  awayClubName: string;
  homeGoals: number;
  awayGoals: number;
  status: 'scheduled' | 'finished';
  highlights: string[];
  playedByUid: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface RoomMessage {
  id: string;
  roomId: string;
  senderUid: string;
  senderName: string;
  clubAbbr: string;
  text: string;
  createdAt?: Timestamp;
}

const VALID_ID_RE = /^[a-zA-Z0-9_-]+$/;

function sanitizeId(raw: string, fallback = 'clube'): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64);
  return cleaned.length > 0 && VALID_ID_RE.test(cleaned) ? cleaned : fallback;
}

function safeDisplayName(user: User, fallback = 'Técnico'): string {
  const base = (user.displayName || fallback).trim().slice(0, 50);
  return base.length > 0 ? base : fallback;
}

function clampInt(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(n)));
}

export function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `PM27-${suffix}`;
}

export function normalizeRoomCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 32);
}

export async function ensureOnlineProfile(
  user: User,
  favoriteClub: Club
): Promise<OnlineProfile> {
  const path = `onlineProfiles/${user.uid}`;
  const ref = doc(db, 'onlineProfiles', user.uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data() as OnlineProfile;
    }
    const profileData = {
      userId: user.uid,
      displayName: safeDisplayName(user),
      favoriteClubId: sanitizeId(favoriteClub.id),
      favoriteClubName: favoriteClub.shortName.slice(0, 60) || 'Clube',
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      points: 0,
      trophies: 0,
      isPublicLeaderboard: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, profileData);
    return {
      ...profileData,
      createdAt: undefined,
      updatedAt: undefined,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeLeaderboard(
  onData: (profiles: OnlineProfile[]) => void,
  onError?: (err: Error) => void,
  maxItems = 50
): Unsubscribe {
  const path = 'onlineProfiles';
  const q = query(
    collection(db, 'onlineProfiles'),
    where('isPublicLeaderboard', '==', true),
    limit(maxItems)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => d.data() as OnlineProfile);
      items.sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        const gdA = a.goalsFor - a.goalsAgainst;
        const gdB = b.goalsFor - b.goalsAgainst;
        if (gdB !== gdA) return gdB - gdA;
        if (b.won !== a.won) return b.won - a.won;
        return b.goalsFor - a.goalsFor;
      });
      onData(items);
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    }
  );
}

export function subscribePublicRooms(
  onData: (rooms: OnlineRoom[]) => void,
  onError?: (err: Error) => void,
  maxItems = 20
): Unsubscribe {
  const path = 'onlineRooms';
  const q = query(
    collection(db, 'onlineRooms'),
    where('isPublic', '==', true),
    limit(maxItems)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => d.data() as OnlineRoom)
        .filter((r) => r.status !== 'finished');
      items.sort((a, b) => {
        const tA = a.updatedAt?.toMillis() ?? a.createdAt?.toMillis() ?? 0;
        const tB = b.updatedAt?.toMillis() ?? b.createdAt?.toMillis() ?? 0;
        return tB - tA;
      });
      onData(items);
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    }
  );
}

export function subscribeRoom(
  roomId: string,
  onData: (room: OnlineRoom | null) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = `onlineRooms/${roomId}`;
  return onSnapshot(
    doc(db, 'onlineRooms', roomId),
    (snap) => {
      onData(snap.exists() ? (snap.data() as OnlineRoom) : null);
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.GET, path);
      }
    }
  );
}

export function subscribeRoomMembers(
  roomId: string,
  onData: (members: RoomMember[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = `onlineRooms/${roomId}/members`;
  const q = query(collection(db, 'onlineRooms', roomId, 'members'), limit(12));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => d.data() as RoomMember);
      list.sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        const gdA = a.goalsFor - a.goalsAgainst;
        const gdB = b.goalsFor - b.goalsAgainst;
        if (gdB !== gdA) return gdB - gdA;
        if (b.won !== a.won) return b.won - a.won;
        return a.clubName.localeCompare(b.clubName);
      });
      onData(list);
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    }
  );
}

export function subscribeRoomMatches(
  roomId: string,
  onData: (matches: RoomMatch[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = `onlineRooms/${roomId}/matches`;
  const q = query(collection(db, 'onlineRooms', roomId, 'matches'), limit(80));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => d.data() as RoomMatch);
      list.sort((a, b) => {
        if (a.round !== b.round) return a.round - b.round;
        return a.id.localeCompare(b.id);
      });
      onData(list);
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    }
  );
}

export function subscribeRoomMessages(
  roomId: string,
  onData: (messages: RoomMessage[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = `onlineRooms/${roomId}/messages`;
  const q = query(collection(db, 'onlineRooms', roomId, 'messages'), limit(60));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => d.data() as RoomMessage);
      list.sort((a, b) => {
        const tA = a.createdAt?.toMillis() ?? Date.now();
        const tB = b.createdAt?.toMillis() ?? Date.now();
        return tA - tB;
      });
      onData(list);
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    }
  );
}

export async function createOnlineRoom(
  user: User,
  rawName: string,
  isPublic: boolean,
  maxPlayers: number,
  club: Club,
  formation: FormationId,
  mentality: Mentality,
  teamStrength: number
): Promise<string> {
  const roomId = generateRoomCode();
  const roomPath = `onlineRooms/${roomId}`;
  const roomName = rawName.trim().slice(0, 60);
  if (roomName.length < 2) {
    throw new Error('O nome da sala precisa ter pelo menos 2 caracteres.');
  }

  try {
    const batch = writeBatch(db);
    const roomRef = doc(db, 'onlineRooms', roomId);
    const memberRef = doc(db, 'onlineRooms', roomId, 'members', user.uid);

    batch.set(roomRef, {
      roomId,
      name: roomName,
      hostUid: user.uid,
      status: 'lobby',
      maxPlayers: clampInt(maxPlayers, 2, 8),
      memberCount: 1,
      currentRound: 0,
      isPublic,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    batch.set(memberRef, {
      uid: user.uid,
      roomId,
      displayName: safeDisplayName(user),
      clubId: sanitizeId(club.id),
      clubName: club.shortName.slice(0, 60),
      clubAbbr: club.abbr.slice(0, 8),
      clubColor: club.primaryColor.slice(0, 16) || '#10b981',
      formation,
      mentality,
      teamStrength: clampInt(teamStrength, 40, 99),
      ready: true,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      points: 0,
      joinedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    await batch.commit();
    return roomId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, roomPath);
  }
}

export async function joinOnlineRoom(
  user: User,
  rawRoomId: string,
  club: Club,
  formation: FormationId,
  mentality: Mentality,
  teamStrength: number
): Promise<string> {
  const roomId = normalizeRoomCode(rawRoomId);
  if (!roomId || !VALID_ID_RE.test(roomId)) {
    throw new Error('Código da sala inválido.');
  }
  const roomPath = `onlineRooms/${roomId}`;

  try {
    const roomRef = doc(db, 'onlineRooms', roomId);
    const memberRef = doc(db, 'onlineRooms', roomId, 'members', user.uid);
    const roomSnap = await getDoc(roomRef);
    if (!roomSnap.exists()) {
      throw new Error('Sala não encontrada. Verifique o código de convite.');
    }
    const room = roomSnap.data() as OnlineRoom;

    const existingMember = await getDoc(memberRef);
    if (existingMember.exists()) {
      return roomId;
    }

    if (room.status !== 'lobby') {
      throw new Error('Esta liga online já está em andamento ou encerrada.');
    }
    if (room.memberCount >= room.maxPlayers) {
      throw new Error('Esta sala já atingiu o limite máximo de técnicos.');
    }

    const batch = writeBatch(db);
    batch.set(memberRef, {
      uid: user.uid,
      roomId,
      displayName: safeDisplayName(user),
      clubId: sanitizeId(club.id),
      clubName: club.shortName.slice(0, 60),
      clubAbbr: club.abbr.slice(0, 8),
      clubColor: club.primaryColor.slice(0, 16) || '#10b981',
      formation,
      mentality,
      teamStrength: clampInt(teamStrength, 40, 99),
      ready: false,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      points: 0,
      joinedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    batch.update(roomRef, {
      memberCount: room.memberCount + 1,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
    return roomId;
  } catch (error) {
    if (
      error instanceof Error &&
      (error.message.includes('Sala não encontrada') ||
        error.message.includes('já está em andamento') ||
        error.message.includes('limite máximo') ||
        error.message.includes('Código da sala'))
    ) {
      throw error;
    }
    handleFirestoreError(error, OperationType.WRITE, roomPath);
  }
}

export async function leaveOnlineRoom(
  user: User,
  room: OnlineRoom
): Promise<void> {
  const roomPath = `onlineRooms/${room.roomId}`;
  try {
    const batch = writeBatch(db);
    const roomRef = doc(db, 'onlineRooms', room.roomId);
    const memberRef = doc(db, 'onlineRooms', room.roomId, 'members', user.uid);

    batch.delete(memberRef);
    if (room.memberCount <= 1 && room.hostUid === user.uid) {
      batch.delete(roomRef);
    } else if (room.memberCount > 1 && room.status !== 'finished') {
      batch.update(roomRef, {
        memberCount: room.memberCount - 1,
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, roomPath);
  }
}

export async function updateMyMemberSetup(
  user: User,
  roomId: string,
  patch: Partial<{
    displayName: string;
    club: Club;
    formation: FormationId;
    mentality: Mentality;
    teamStrength: number;
    ready: boolean;
  }>
): Promise<void> {
  const memberPath = `onlineRooms/${roomId}/members/${user.uid}`;
  try {
    const payload: Record<string, unknown> = {
      updatedAt: serverTimestamp(),
    };
    if (patch.displayName !== undefined) {
      payload.displayName = patch.displayName.trim().slice(0, 50) || 'Técnico';
    }
    if (patch.club) {
      payload.clubId = sanitizeId(patch.club.id);
      payload.clubName = patch.club.shortName.slice(0, 60);
      payload.clubAbbr = patch.club.abbr.slice(0, 8);
      payload.clubColor = patch.club.primaryColor.slice(0, 16) || '#10b981';
    }
    if (patch.formation) payload.formation = patch.formation;
    if (patch.mentality) payload.mentality = patch.mentality;
    if (patch.teamStrength !== undefined) {
      payload.teamStrength = clampInt(patch.teamStrength, 40, 99);
    }
    if (patch.ready !== undefined) payload.ready = patch.ready;

    await setDoc(doc(db, 'onlineRooms', roomId, 'members', user.uid), payload, {
      merge: true,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, memberPath);
  }
}

export async function startOnlineLeague(
  roomId: string,
  members: RoomMember[]
): Promise<void> {
  if (members.length < 2) {
    throw new Error('É necessário pelo menos 2 técnicos na sala para iniciar.');
  }
  const path = `onlineRooms/${roomId}`;
  try {
    // Double round-robin schedule (turno e returno)
    const batch = writeBatch(db);
    const participants = members.map((m) => m);
    const list: (RoomMember | null)[] = [...participants];
    if (list.length % 2 === 1) list.push(null);
    const n = list.length;
    const roundsPerLeg = n - 1;
    let matchCounter = 1;

    for (let leg = 0; leg < 2; leg++) {
      const rotation = [...list];
      for (let r = 0; r < roundsPerLeg; r++) {
        const roundNum = leg * roundsPerLeg + r + 1;
        for (let i = 0; i < n / 2; i++) {
          const a = rotation[i];
          const b = rotation[n - 1 - i];
          if (!a || !b) continue;
          const home = leg === 0 ? a : b;
          const away = leg === 0 ? b : a;
          const matchId = `m_${roundNum}_${matchCounter++}`;
          const matchRef = doc(db, 'onlineRooms', roomId, 'matches', matchId);
          batch.set(matchRef, {
            id: matchId,
            roomId,
            round: roundNum,
            homeUid: home.uid,
            awayUid: away.uid,
            homeClubId: home.clubId,
            awayClubId: away.clubId,
            homeClubName: home.clubName,
            awayClubName: away.clubName,
            homeGoals: 0,
            awayGoals: 0,
            status: 'scheduled',
            highlights: [],
            playedByUid: '',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
        // Circle rotation
        const fixed = rotation[0];
        const rest = rotation.slice(1);
        rest.unshift(rest.pop()!);
        rotation.splice(0, rotation.length, fixed, ...rest);
      }
    }

    batch.update(doc(db, 'onlineRooms', roomId), {
      status: 'active',
      currentRound: 1,
      updatedAt: serverTimestamp(),
    });

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

function mentalityBonus(m: Mentality): { atk: number; def: number } {
  switch (m) {
    case 'muito_ofensiva':
      return { atk: 4, def: -3 };
    case 'ofensiva':
      return { atk: 2, def: -1 };
    case 'defensiva':
      return { atk: -1, def: 2 };
    case 'muito_defensiva':
      return { atk: -3, def: 4 };
    default:
      return { atk: 0, def: 0 };
  }
}

function formationBonus(f: FormationId): { atk: number; def: number } {
  switch (f) {
    case '3-4-3':
      return { atk: 3, def: -2 };
    case '4-3-3':
      return { atk: 1.5, def: -0.5 };
    case '4-2-3-1':
      return { atk: 1, def: 0.5 };
    case '5-3-2':
      return { atk: -1.5, def: 3 };
    case '4-1-4-1':
      return { atk: -0.5, def: 1.5 };
    default:
      return { atk: 0, def: 0 };
  }
}

export interface OnlineMatchResult {
  homeGoals: number;
  awayGoals: number;
  highlights: string[];
}

export function simulateOnlineMatchOutcome(
  homeMember: RoomMember,
  awayMember: RoomMember,
  state: SaveState
): OnlineMatchResult {
  const homeReal = state.clubs[homeMember.clubId]
    ? getTeamStrength(homeMember.clubId, state).overall
    : homeMember.teamStrength;
  const awayReal = state.clubs[awayMember.clubId]
    ? getTeamStrength(awayMember.clubId, state).overall
    : awayMember.teamStrength;

  const hOvr = (homeReal + homeMember.teamStrength) / 2;
  const aOvr = (awayReal + awayMember.teamStrength) / 2;

  const hMent = mentalityBonus(homeMember.mentality);
  const aMent = mentalityBonus(awayMember.mentality);
  const hForm = formationBonus(homeMember.formation);
  const aForm = formationBonus(awayMember.formation);

  // Home advantage + tactical balance
  const hExpected = Math.max(
    0.35,
    1.45 + (hOvr - aOvr) * 0.055 + (hMent.atk + hForm.atk - aMent.def - aForm.def) * 0.06
  );
  const aExpected = Math.max(
    0.25,
    1.15 + (aOvr - hOvr) * 0.055 + (aMent.atk + aForm.atk - hMent.def - hForm.def) * 0.06
  );

  const sampleGoals = (lambda: number) => {
    const L = Math.exp(-lambda);
    let k = 0;
    let p = 1;
    do {
      k++;
      p *= Math.random();
    } while (p > L && k < 9);
    return Math.max(0, k - 1);
  };

  const homeGoals = clampInt(sampleGoals(hExpected), 0, 8);
  const awayGoals = clampInt(sampleGoals(aExpected), 0, 8);

  const events: { min: number; text: string }[] = [];
  const usedMins = new Set<number>();
  const pickMin = () => {
    let m = 5 + Math.floor(Math.random() * 85);
    while (usedMins.has(m)) m = 1 + ((m + 3) % 90);
    usedMins.add(m);
    return m;
  };

  for (let i = 0; i < homeGoals; i++) {
    const min = pickMin();
    const isVar = Math.random() < 0.25;
    events.push({
      min,
      text: isVar
        ? `${min}' GOL (${homeMember.clubAbbr}) — confirmado pelo VAR!`
        : `${min}' GOL! ${homeMember.clubName} balança a rede!`,
    });
  }
  for (let i = 0; i < awayGoals; i++) {
    const min = pickMin();
    const isVar = Math.random() < 0.25;
    events.push({
      min,
      text: isVar
        ? `${min}' GOL (${awayMember.clubAbbr}) — validado após revisão VAR!`
        : `${min}' GOL! ${awayMember.clubName} marca!`,
    });
  }

  // Add 1-2 atmospheric VAR/offside highlights
  if (Math.random() < 0.45 && events.length < 10) {
    const min = pickMin();
    const team = Math.random() < 0.5 ? homeMember.clubAbbr : awayMember.clubAbbr;
    events.push({
      min,
      text: `${min}' VAR ANULA gol do ${team} por impedimento milimétrico!`,
    });
  }
  if (Math.random() < 0.6 && events.length < 10) {
    const min = pickMin();
    const team = Math.random() < 0.5 ? homeMember.clubName : awayMember.clubName;
    events.push({
      min,
      text: `${min}' Grande defesa do goleiro salva o ${team}!`,
    });
  }

  events.sort((a, b) => a.min - b.min);
  const highlights = events.slice(0, 12).map((e) => e.text.slice(0, 120));

  return { homeGoals, awayGoals, highlights };
}

export async function commitOnlineMatch(
  user: User,
  roomId: string,
  match: RoomMatch,
  result: OnlineMatchResult,
  state: SaveState,
  allMatches: RoomMatch[]
): Promise<void> {
  const matchPath = `onlineRooms/${roomId}/matches/${match.id}`;
  try {
    const homeMemberRef = doc(db, 'onlineRooms', roomId, 'members', match.homeUid);
    const awayMemberRef = doc(db, 'onlineRooms', roomId, 'members', match.awayUid);
    const matchRef = doc(db, 'onlineRooms', roomId, 'matches', match.id);

    const [homeSnap, awaySnap] = await Promise.all([
      getDoc(homeMemberRef),
      getDoc(awayMemberRef),
    ]);
    if (!homeSnap.exists() || !awaySnap.exists()) {
      throw new Error('Membros da partida não encontrados.');
    }
    const homeM = homeSnap.data() as RoomMember;
    const awayM = awaySnap.data() as RoomMember;

    const homeWin = result.homeGoals > result.awayGoals ? 1 : 0;
    const awayWin = result.awayGoals > result.homeGoals ? 1 : 0;
    const draw = result.homeGoals === result.awayGoals ? 1 : 0;
    const homePts = homeWin * 3 + draw;
    const awayPts = awayWin * 3 + draw;

    const batch = writeBatch(db);
    batch.update(matchRef, {
      homeGoals: result.homeGoals,
      awayGoals: result.awayGoals,
      status: 'finished',
      highlights: result.highlights.slice(0, 15),
      playedByUid: user.uid,
      updatedAt: serverTimestamp(),
    });

    batch.update(homeMemberRef, {
      played: homeM.played + 1,
      won: homeM.won + homeWin,
      drawn: homeM.drawn + draw,
      lost: homeM.lost + awayWin,
      goalsFor: homeM.goalsFor + result.homeGoals,
      goalsAgainst: homeM.goalsAgainst + result.awayGoals,
      points: homeM.points + homePts,
      updatedAt: serverTimestamp(),
    });

    batch.update(awayMemberRef, {
      played: awayM.played + 1,
      won: awayM.won + awayWin,
      drawn: awayM.drawn + draw,
      lost: awayM.lost + homeWin,
      goalsFor: awayM.goalsFor + result.awayGoals,
      goalsAgainst: awayM.goalsAgainst + result.homeGoals,
      points: awayM.points + awayPts,
      updatedAt: serverTimestamp(),
    });

    // Update current user's own public leaderboard profile if they participated
    const isHomeUser = match.homeUid === user.uid;
    const isAwayUser = match.awayUid === user.uid;
    if (isHomeUser || isAwayUser) {
      const profileRef = doc(db, 'onlineProfiles', user.uid);
      const profileSnap = await getDoc(profileRef);
      const myGF = isHomeUser ? result.homeGoals : result.awayGoals;
      const myGA = isHomeUser ? result.awayGoals : result.homeGoals;
      const myWin = isHomeUser ? homeWin : awayWin;
      const myLoss = isHomeUser ? awayWin : homeWin;
      const myPts = isHomeUser ? homePts : awayPts;
      const favClub = state.clubs[state.manager.clubId];

      if (profileSnap.exists()) {
        const p = profileSnap.data() as OnlineProfile;
        batch.update(profileRef, {
          displayName: safeDisplayName(user),
          played: p.played + 1,
          won: p.won + myWin,
          drawn: p.drawn + draw,
          lost: p.lost + myLoss,
          goalsFor: p.goalsFor + myGF,
          goalsAgainst: p.goalsAgainst + myGA,
          points: p.points + myPts,
          updatedAt: serverTimestamp(),
        });
      } else {
        batch.set(profileRef, {
          userId: user.uid,
          displayName: safeDisplayName(user),
          favoriteClubId: sanitizeId(favClub?.id || 'flamengo'),
          favoriteClubName: favClub?.shortName?.slice(0, 60) || 'Clube',
          played: 1,
          won: myWin,
          drawn: draw,
          lost: myLoss,
          goalsFor: myGF,
          goalsAgainst: myGA,
          points: myPts,
          trophies: 0,
          isPublicLeaderboard: true,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    }

    await batch.commit();

    // If all matches in the room are now finished, host marks the league finished
    const remaining = allMatches.filter(
      (m) => m.id !== match.id && m.status === 'scheduled'
    );
    if (remaining.length === 0) {
      const roomRef = doc(db, 'onlineRooms', roomId);
      const roomSnap = await getDoc(roomRef);
      if (roomSnap.exists() && (roomSnap.data() as OnlineRoom).hostUid === user.uid) {
        const finishBatch = writeBatch(db);
        finishBatch.update(roomRef, {
          status: 'finished',
          updatedAt: serverTimestamp(),
        });
        await finishBatch.commit();
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, matchPath);
  }
}

export async function sendRoomMessage(
  user: User,
  roomId: string,
  clubAbbr: string,
  rawText: string
): Promise<void> {
  const text = rawText.trim().slice(0, 240);
  if (!text) return;
  const msgId = `msg_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  const msgPath = `onlineRooms/${roomId}/messages/${msgId}`;
  try {
    await setDoc(doc(db, 'onlineRooms', roomId, 'messages', msgId), {
      id: msgId,
      roomId,
      senderUid: user.uid,
      senderName: safeDisplayName(user),
      clubAbbr: clubAbbr.slice(0, 8) || 'PM',
      text,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, msgPath);
  }
}
