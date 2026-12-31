import React, { useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  Check,
  Copy,
  Crown,
  Globe,
  KeyRound,
  Lock,
  LogIn,
  LogOut,
  MessageSquare,
  Play,
  Plus,
  Send,
  Shield,
  Trophy,
  Users,
  Wifi,
  X,
} from 'lucide-react';
import { FormationId, Mentality, SaveState } from '../types/fm';
import { getTeamStrength } from '../engine/season';
import {
  auth,
  signInWithGoogle,
  signOutUser,
  testConnection,
} from '../lib/firebase';
import {
  commitOnlineMatch,
  createOnlineRoom,
  ensureOnlineProfile,
  joinOnlineRoom,
  leaveOnlineRoom,
  normalizeRoomCode,
  OnlineMatchResult,
  OnlineProfile,
  OnlineRoom,
  RoomMatch,
  RoomMember,
  RoomMessage,
  sendRoomMessage,
  simulateOnlineMatchOutcome,
  startOnlineLeague,
  subscribeLeaderboard,
  subscribePublicRooms,
  subscribeRoom,
  subscribeRoomMatches,
  subscribeRoomMembers,
  subscribeRoomMessages,
  updateMyMemberSetup,
} from '../engine/online';
import { ClubCrest } from './ClubCrest';

interface OnlineViewProps {
  state: SaveState;
}

type OnlineSubTab = 'lobby' | 'sala' | 'ranking';

const LAST_ROOM_STORAGE_KEY = 'pm27_last_online_room';

const FORMATIONS: FormationId[] = [
  '4-3-3',
  '4-2-3-1',
  '4-4-2',
  '3-5-2',
  '4-1-4-1',
  '5-3-2',
  '3-4-3',
];

const MENTALITIES: { id: Mentality; label: string }[] = [
  { id: 'muito_defensiva', label: 'Muito Defensiva' },
  { id: 'defensiva', label: 'Defensiva' },
  { id: 'equilibrada', label: 'Equilibrada' },
  { id: 'ofensiva', label: 'Ofensiva' },
  { id: 'muito_ofensiva', label: 'Muito Ofensiva' },
];

export const OnlineView: React.FC<OnlineViewProps> = ({ state }) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [subTab, setSubTab] = useState<OnlineSubTab>('lobby');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  // Lobby state
  const [publicRooms, setPublicRooms] = useState<OnlineRoom[]>([]);
  const [leaderboard, setLeaderboard] = useState<OnlineProfile[]>([]);
  const [roomName, setRoomName] = useState('');
  const [maxPlayers, setMaxPlayers] = useState(4);
  const [isPublic, setIsPublic] = useState(true);
  const [joinCode, setJoinCode] = useState('');

  // Active room state
  const [activeRoomId, setActiveRoomId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(LAST_ROOM_STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [activeRoom, setActiveRoom] = useState<OnlineRoom | null>(null);
  const [members, setMembers] = useState<RoomMember[]>([]);
  const [matches, setMatches] = useState<RoomMatch[]>([]);
  const [messages, setMessages] = useState<RoomMessage[]>([]);
  const [chatText, setChatText] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  // Live online match modal state
  const [simModal, setSimModal] = useState<{
    match: RoomMatch;
    home: RoomMember;
    away: RoomMember;
    result: OnlineMatchResult;
    minute: number;
    homeShown: number;
    awayShown: number;
    revealedEvents: string[];
    done: boolean;
    saved: boolean;
  } | null>(null);
  const simTimerRef = useRef<number | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const [reportMatch, setReportMatch] = useState<RoomMatch | null>(null);

  const userClub = state.clubs[state.manager.clubId] || Object.values(state.clubs)[0];
  const userTactics = state.tactics[userClub.id];
  const userStrength = useMemo(
    () => getTeamStrength(userClub.id, state).overall,
    [userClub.id, state]
  );

  const availableClubs = useMemo(() => {
    const top = Object.values(state.clubs)
      .sort((a, b) => b.reputation - a.reputation || a.shortName.localeCompare(b.shortName))
      .slice(0, 120);
    if (userClub && !top.some((c) => c.id === userClub.id)) {
      top.unshift(userClub);
    }
    return top;
  }, [state.clubs, userClub]);

  const showInfo = (msg: string) => {
    setInfoMsg(msg);
    setErrorMsg(null);
    window.setTimeout(() => {
      setInfoMsg((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const showErr = (err: unknown) => {
    let text = 'Erro ao comunicar com o servidor online.';
    if (err instanceof Error) {
      try {
        const parsed = JSON.parse(err.message);
        text = parsed?.error || err.message;
      } catch {
        text = err.message;
      }
    }
    setErrorMsg(text);
    setInfoMsg(null);
  };

  // Auth listener & connection test
  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setAuthReady(true);
      if (u && userClub) {
        try {
          await ensureOnlineProfile(u, userClub);
        } catch (err) {
          showErr(err);
        }
      }
    });
    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Lobby & Leaderboard listeners (guarded on authReady && user)
  useEffect(() => {
    if (!authReady || !user) {
      setPublicRooms([]);
      setLeaderboard([]);
      return;
    }
    const unsubRooms = subscribePublicRooms(setPublicRooms, showErr);
    const unsubBoard = subscribeLeaderboard(setLeaderboard, showErr);
    return () => {
      unsubRooms();
      unsubBoard();
    };
  }, [authReady, user]);

  // Active room listeners
  useEffect(() => {
    if (!authReady || !user || !activeRoomId) {
      setActiveRoom(null);
      setMembers([]);
      setMatches([]);
      setMessages([]);
      return;
    }

    const unsubRoom = subscribeRoom(
      activeRoomId,
      (room) => {
        if (!room) {
          setActiveRoom(null);
          setActiveRoomId(null);
          try {
            localStorage.removeItem(LAST_ROOM_STORAGE_KEY);
          } catch {
            // ignore
          }
          setSubTab('lobby');
          return;
        }
        setActiveRoom(room);
      },
      (err) => {
        showErr(err);
      }
    );

    const unsubMembers = subscribeRoomMembers(activeRoomId, setMembers, (err) => {
      console.warn('Members sync warning:', err.message);
    });
    const unsubMatches = subscribeRoomMatches(activeRoomId, setMatches, (err) => {
      console.warn('Matches sync warning:', err.message);
    });
    const unsubMessages = subscribeRoomMessages(activeRoomId, setMessages, (err) => {
      console.warn('Messages sync warning:', err.message);
    });

    return () => {
      unsubRoom();
      unsubMembers();
      unsubMatches();
      unsubMessages();
    };
  }, [authReady, user, activeRoomId]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  useEffect(() => {
    return () => {
      if (simTimerRef.current) window.clearInterval(simTimerRef.current);
    };
  }, []);

  const myMember = useMemo(
    () => (user ? members.find((m) => m.uid === user.uid) ?? null : null),
    [members, user]
  );

  const isHost = Boolean(user && activeRoom && activeRoom.hostUid === user.uid);

  const persistRoomId = (id: string | null) => {
    setActiveRoomId(id);
    try {
      if (id) localStorage.setItem(LAST_ROOM_STORAGE_KEY, id);
      else localStorage.removeItem(LAST_ROOM_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleLogin = async () => {
    setBusy(true);
    setErrorMsg(null);
    try {
      const u = await signInWithGoogle();
      await ensureOnlineProfile(u, userClub);
      showInfo(`Conectado como ${u.displayName || 'Técnico'}!`);
    } catch (err) {
      showErr(err);
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    setBusy(true);
    try {
      await signOutUser();
      persistRoomId(null);
      setSubTab('lobby');
      showInfo('Sessão online encerrada.');
    } catch (err) {
      showErr(err);
    } finally {
      setBusy(false);
    }
  };

  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setBusy(true);
    setErrorMsg(null);
    try {
      const id = await createOnlineRoom(
        user,
        roomName || `Liga ${userClub.shortName}`,
        isPublic,
        maxPlayers,
        userClub,
        userTactics?.formation || '4-3-3',
        userTactics?.mentality || 'equilibrada',
        userStrength
      );
      persistRoomId(id);
      setRoomName('');
      setSubTab('sala');
      showInfo(`Sala criada! Código de convite: ${id}`);
    } catch (err) {
      showErr(err);
    } finally {
      setBusy(false);
    }
  };

  const handleJoinRoom = async (code: string) => {
    if (!user) return;
    const normalized = normalizeRoomCode(code);
    if (!normalized) {
      setErrorMsg('Informe um código de sala válido.');
      return;
    }
    setBusy(true);
    setErrorMsg(null);
    try {
      const id = await joinOnlineRoom(
        user,
        normalized,
        userClub,
        userTactics?.formation || '4-3-3',
        userTactics?.mentality || 'equilibrada',
        userStrength
      );
      persistRoomId(id);
      setJoinCode('');
      setSubTab('sala');
      showInfo(`Você entrou na sala ${id}!`);
    } catch (err) {
      showErr(err);
    } finally {
      setBusy(false);
    }
  };

  const handleLeaveRoom = async () => {
    if (!user || !activeRoom) return;
    setBusy(true);
    setErrorMsg(null);
    try {
      await leaveOnlineRoom(user, activeRoom);
      persistRoomId(null);
      setSubTab('lobby');
      showInfo('Você saiu da sala online.');
    } catch (err) {
      showErr(err);
    } finally {
      setBusy(false);
    }
  };

  const handleUpdateSetup = async (
    patch: Partial<{
      clubId: string;
      formation: FormationId;
      mentality: Mentality;
      ready: boolean;
    }>
  ) => {
    if (!user || !activeRoomId) return;
    setErrorMsg(null);
    try {
      if (patch.clubId) {
        const club = state.clubs[patch.clubId];
        if (!club) return;
        const strength = getTeamStrength(club.id, state).overall;
        await updateMyMemberSetup(user, activeRoomId, {
          club,
          teamStrength: strength,
        });
      } else {
        await updateMyMemberSetup(user, activeRoomId, {
          formation: patch.formation,
          mentality: patch.mentality,
          ready: patch.ready,
        });
      }
    } catch (err) {
      showErr(err);
    }
  };

  const handleStartLeague = async () => {
    if (!activeRoomId || !isHost) return;
    setBusy(true);
    setErrorMsg(null);
    try {
      await startOnlineLeague(activeRoomId, members);
      showInfo('Liga online iniciada! Confrontos de turno e returno gerados.');
    } catch (err) {
      showErr(err);
    } finally {
      setBusy(false);
    }
  };

  const handlePlayMatch = (match: RoomMatch) => {
    if (!user || !activeRoomId) return;
    const home = members.find((m) => m.uid === match.homeUid);
    const away = members.find((m) => m.uid === match.awayUid);
    if (!home || !away) return;

    const result = simulateOnlineMatchOutcome(home, away, state);
    setSimModal({
      match,
      home,
      away,
      result,
      minute: 0,
      homeShown: 0,
      awayShown: 0,
      revealedEvents: [],
      done: false,
      saved: false,
    });

    if (simTimerRef.current) window.clearInterval(simTimerRef.current);

    let currentMin = 0;
    const parsedEvents = result.highlights.map((text, idx) => {
      const m = parseInt(text.split("'")[0], 10);
      return { min: Number.isNaN(m) ? 45 : m, text, idx };
    });

    // Assign exact side tags to goal events so mirror matches (same club vs same club) display accurately
    let hCountLeft = result.homeGoals;
    let aCountLeft = result.awayGoals;
    const taggedEvents = parsedEvents.map((ev) => {
      if (!ev.text.includes('GOL') || ev.text.includes('ANULA')) {
        return { ...ev, side: 'none' as const };
      }
      const matchesHome =
        ev.text.includes(`(${home.clubAbbr})`) || ev.text.includes(`${home.clubName} balança`);
      const matchesAway =
        ev.text.includes(`(${away.clubAbbr})`) || ev.text.includes(`${away.clubName} marca`);
      if (matchesHome && (!matchesAway || hCountLeft >= aCountLeft) && hCountLeft > 0) {
        hCountLeft--;
        return { ...ev, side: 'home' as const };
      }
      if (aCountLeft > 0) {
        aCountLeft--;
        return { ...ev, side: 'away' as const };
      }
      return { ...ev, side: 'none' as const };
    });

    simTimerRef.current = window.setInterval(() => {
      currentMin = Math.min(90, currentMin + 5);
      const active = taggedEvents.filter((e) => e.min <= currentMin);
      const shown = active.map((e) => e.text);
      const hGoals = active.filter((e) => e.side === 'home').length;
      const aGoals = active.filter((e) => e.side === 'away').length;

      setSimModal((prev) =>
        prev
          ? {
              ...prev,
              minute: currentMin,
              homeShown: currentMin >= 90 ? result.homeGoals : hGoals,
              awayShown: currentMin >= 90 ? result.awayGoals : aGoals,
              revealedEvents: shown,
              done: currentMin >= 90,
            }
          : null
      );

      if (currentMin >= 90 && simTimerRef.current) {
        window.clearInterval(simTimerRef.current);
        simTimerRef.current = null;
        void commitOnlineMatch(user, activeRoomId, match, result, state, matches)
          .then(() => {
            setSimModal((prev) => (prev ? { ...prev, saved: true } : null));
            showInfo(`Resultado salvo: ${home.clubAbbr} ${result.homeGoals} x ${result.awayGoals} ${away.clubAbbr}`);
          })
          .catch((err) => {
            showErr(err);
          });
      }
    }, 180);
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !activeRoomId || !chatText.trim()) return;
    const text = chatText;
    setChatText('');
    try {
      await sendRoomMessage(
        user,
        activeRoomId,
        myMember?.clubAbbr || userClub.abbr,
        text
      );
    } catch (err) {
      showErr(err);
    }
  };

  const handleCopyCode = async () => {
    if (!activeRoom) return;
    try {
      await navigator.clipboard.writeText(activeRoom.roomId);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      showInfo(`Código da sala: ${activeRoom.roomId}`);
    }
  };

  const matchesByRound = useMemo(() => {
    const map = new Map<number, RoomMatch[]>();
    for (const m of matches) {
      if (!map.has(m.round)) map.set(m.round, []);
      map.get(m.round)!.push(m);
    }
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [matches]);

  if (!authReady) {
    return (
      <div className="bg-[#0b1220] border border-slate-800/80 rounded-lg p-12 text-center text-sm text-slate-400">
        Conectando ao servidor multiplayer...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto py-8 space-y-6">
        <div className="bg-[#0b1220] border border-slate-800/90 rounded-xl p-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto">
            <Wifi className="w-8 h-8 text-emerald-400" />
          </div>
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-bold text-white tracking-tight">
              Pro Manager 27 Online
            </h2>
            <p className="text-sm text-slate-400 max-w-lg mx-auto">
              Crie salas privadas ou públicas para disputar ligas de turno e returno em tempo real com amigos, escolha sua formação e suba no ranking global de técnicos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-left max-w-2xl mx-auto">
            <div className="bg-[#0e1625] border border-slate-800/80 rounded-lg p-4">
              <Users className="w-5 h-5 text-emerald-400 mb-2" />
              <div className="text-xs font-semibold text-white">Salas até 8 Técnicos</div>
              <div className="text-[11px] text-slate-400 mt-1">Convide amigos com código único e escolha qualquer clube.</div>
            </div>
            <div className="bg-[#0e1625] border border-slate-800/80 rounded-lg p-4">
              <Trophy className="w-5 h-5 text-amber-400 mb-2" />
              <div className="text-xs font-semibold text-white">Ligas em Tempo Real</div>
              <div className="text-[11px] text-slate-400 mt-1">Tabela, confrontos e lances com VAR sincronizados ao vivo.</div>
            </div>
            <div className="bg-[#0e1625] border border-slate-800/80 rounded-lg p-4">
              <Globe className="w-5 h-5 text-sky-400 mb-2" />
              <div className="text-xs font-semibold text-white">Ranking Global</div>
              <div className="text-[11px] text-slate-400 mt-1">Some pontos e saldo de gols contra outros treinadores.</div>
            </div>
          </div>

          {errorMsg && (
            <div className="text-xs text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-md px-4 py-2 max-w-md mx-auto">
              {errorMsg}
            </div>
          )}

          <button
            onClick={handleLogin}
            disabled={busy}
            className="inline-flex items-center gap-2.5 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            {busy ? 'Conectando...' : 'Entrar com Google'}
          </button>

          <p className="text-[11px] text-slate-500">
            Sua carreira offline continua salva normalmente neste dispositivo.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Online top strip */}
      <div className="bg-[#0b1220] border border-slate-800/80 rounded-lg px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-xs font-bold text-emerald-300">
            {(user.displayName || 'T').slice(0, 1).toUpperCase()}
          </div>
          <div>
            <div className="text-sm font-semibold text-white leading-tight">
              {user.displayName || 'Técnico Online'}
            </div>
            <div className="text-[11px] text-emerald-400">
              Conectado ao servidor · {leaderboard.find((p) => p.userId === user.uid)?.points ?? 0} pts no ranking
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSubTab('lobby')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              subTab === 'lobby'
                ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60 border border-transparent'
            }`}
          >
            Salas & Lobby
          </button>
          {activeRoom && (
            <button
              onClick={() => setSubTab('sala')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                subTab === 'sala'
                  ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60 border border-transparent'
              }`}
            >
              Minha Sala ({activeRoom.roomId})
            </button>
          )}
          <button
            onClick={() => setSubTab('ranking')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              subTab === 'ranking'
                ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60 border border-transparent'
            }`}
          >
            Ranking Global
          </button>
          <button
            onClick={handleLogout}
            title="Sair da conta online"
            className="ml-2 p-2 text-slate-400 hover:text-rose-300 hover:bg-slate-800/60 rounded-md transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="bg-rose-500/10 border border-rose-500/40 rounded-md px-4 py-2.5 text-xs text-rose-200 flex items-center justify-between">
          <span>{errorMsg}</span>
          <button onClick={() => setErrorMsg(null)} className="cursor-pointer">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {infoMsg && (
        <div className="bg-emerald-500/10 border border-emerald-500/40 rounded-md px-4 py-2.5 text-xs text-emerald-200 flex items-center justify-between">
          <span>{infoMsg}</span>
          <button onClick={() => setInfoMsg(null)} className="cursor-pointer">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* LOBBY TAB */}
      {subTab === 'lobby' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Create Room */}
          <div className="lg:col-span-5 bg-[#0b1220] border border-slate-800/80 rounded-lg p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Plus className="w-4 h-4 text-emerald-400" />
              <h3 className="font-display text-lg font-bold text-white">Criar Nova Sala</h3>
            </div>
            <form onSubmit={handleCreateRoom} className="space-y-3.5">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Nome da Liga / Sala
                </label>
                <input
                  type="text"
                  value={roomName}
                  onChange={(e) => setRoomName(e.target.value)}
                  maxLength={50}
                  placeholder={`Liga ${userClub.shortName}`}
                  className="w-full px-3 py-2 bg-[#0e1625] border border-slate-700/80 rounded-md text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Máx. de Técnicos
                  </label>
                  <select
                    value={maxPlayers}
                    onChange={(e) => setMaxPlayers(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-[#0e1625] border border-slate-700/80 rounded-md text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    {[2, 4, 6, 8].map((n) => (
                      <option key={n} value={n}>
                        {n} jogadores
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Visibilidade
                  </label>
                  <select
                    value={isPublic ? 'public' : 'private'}
                    onChange={(e) => setIsPublic(e.target.value === 'public')}
                    className="w-full px-3 py-2 bg-[#0e1625] border border-slate-700/80 rounded-md text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="public">Pública</option>
                    <option value="private">Privada (só código)</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
              >
                {busy ? 'Criando sala...' : 'Criar Sala Online'}
              </button>
            </form>

            <div className="border-t border-slate-800 pt-4 space-y-2.5">
              <div className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-sky-400" />
                <h4 className="text-xs font-semibold text-white">Entrar com Código de Convite</h4>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                  placeholder="Ex: PM27-AB3K"
                  maxLength={20}
                  className="flex-1 px-3 py-2 bg-[#0e1625] border border-slate-700/80 rounded-md text-xs text-white font-mono uppercase focus:outline-none focus:border-sky-500"
                />
                <button
                  onClick={() => handleJoinRoom(joinCode)}
                  disabled={busy || !joinCode.trim()}
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Entrar
                </button>
              </div>
            </div>
          </div>

          {/* Public Rooms List */}
          <div className="lg:col-span-7 bg-[#0b1220] border border-slate-800/80 rounded-lg p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-emerald-400" />
                <h3 className="font-display text-lg font-bold text-white">Salas Públicas Abertas</h3>
              </div>
              <span className="text-[11px] text-slate-400">{publicRooms.length} salas</span>
            </div>

            {publicRooms.length === 0 ? (
              <div className="py-12 text-center border border-dashed border-slate-800 rounded-lg">
                <Users className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                <p className="text-xs text-slate-400">
                  Nenhuma sala pública aberta no momento. Crie a primeira ao lado e convide seus amigos!
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {publicRooms.map((room) => (
                  <div
                    key={room.roomId}
                    className="bg-[#0e1625] border border-slate-800 rounded-lg px-4 py-3 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white truncate">
                          {room.name}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                          {room.roomId}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-3">
                        <span>
                          {room.memberCount}/{room.maxPlayers} técnicos
                        </span>
                        <span className={room.status === 'lobby' ? 'text-emerald-400' : 'text-amber-400'}>
                          {room.status === 'lobby' ? 'Aguardando jogadores' : 'Liga em andamento'}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleJoinRoom(room.roomId)}
                      disabled={busy || (room.status !== 'lobby' && activeRoomId !== room.roomId)}
                      className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-semibold rounded-md transition-colors shrink-0 cursor-pointer"
                    >
                      {activeRoomId === room.roomId ? 'Abrir' : room.status === 'lobby' ? 'Entrar' : 'Em jogo'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ACTIVE ROOM TAB */}
      {subTab === 'sala' && activeRoom && (
        <div className="space-y-5">
          {/* Room Header */}
          <div className="bg-[#0b1220] border border-slate-800/80 rounded-lg p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="font-display text-2xl font-bold text-white">{activeRoom.name}</h2>
                {activeRoom.isPublic ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    <Globe className="w-3 h-3" /> Pública
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    <Lock className="w-3 h-3" /> Privada
                  </span>
                )}
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                  {activeRoom.status === 'lobby'
                    ? 'Aguardando início'
                    : activeRoom.status === 'active'
                      ? 'Liga em andamento'
                      : 'Liga encerrada'}
                </span>
              </div>
              <div className="text-xs text-slate-400 mt-1 flex items-center gap-3">
                <span>
                  Código: <strong className="font-mono text-white">{activeRoom.roomId}</strong>
                </span>
                <button
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 cursor-pointer"
                >
                  {copiedCode ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedCode ? 'Copiado!' : 'Copiar'}
                </button>
                <span>
                  {members.length}/{activeRoom.maxPlayers} técnicos
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {isHost && activeRoom.status === 'lobby' && (
                <button
                  onClick={handleStartLeague}
                  disabled={busy || members.length < 2}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Iniciar Liga Online
                </button>
              )}
              <button
                onClick={handleLeaveRoom}
                disabled={busy}
                className="px-3.5 py-2 bg-slate-800 hover:bg-rose-900/50 text-slate-300 hover:text-rose-200 text-xs font-semibold rounded-md transition-colors cursor-pointer"
              >
                Sair da Sala
              </button>
            </div>
          </div>

          {/* Setup Bar (Lobby only) */}
          {activeRoom.status === 'lobby' && myMember && (
            <div className="bg-[#0b1220] border border-slate-800/80 rounded-lg p-4 grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Seu Clube
                </label>
                <select
                  value={myMember.clubId}
                  onChange={(e) => handleUpdateSetup({ clubId: e.target.value })}
                  className="w-full px-3 py-2 bg-[#0e1625] border border-slate-700 rounded-md text-xs text-white"
                >
                  {availableClubs.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.shortName} ({c.abbr})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Formação
                </label>
                <select
                  value={myMember.formation}
                  onChange={(e) =>
                    handleUpdateSetup({ formation: e.target.value as FormationId })
                  }
                  className="w-full px-3 py-2 bg-[#0e1625] border border-slate-700 rounded-md text-xs text-white"
                >
                  {FORMATIONS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Mentalidade
                </label>
                <select
                  value={myMember.mentality}
                  onChange={(e) =>
                    handleUpdateSetup({ mentality: e.target.value as Mentality })
                  }
                  className="w-full px-3 py-2 bg-[#0e1625] border border-slate-700 rounded-md text-xs text-white"
                >
                  {MENTALITIES.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => handleUpdateSetup({ ready: !myMember.ready })}
                className={`py-2 px-4 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  myMember.ready
                    ? 'bg-emerald-600/25 border border-emerald-500/50 text-emerald-300'
                    : 'bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700'
                }`}
              >
                {myMember.ready ? 'Pronto para jogar' : 'Marcar como Pronto'}
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            {/* Left: Standings + Matches */}
            <div className="xl:col-span-8 space-y-5">
              {/* Members / Standings */}
              <div className="bg-[#0b1220] border border-slate-800/80 rounded-lg overflow-hidden">
                <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-emerald-400" />
                    <h3 className="font-display text-base font-bold text-white">
                      {activeRoom.status === 'lobby' ? 'Técnicos na Sala' : 'Classificação da Liga'}
                    </h3>
                  </div>
                  <span className="text-[11px] text-slate-400">
                    Turno e returno
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="text-[11px] text-slate-400 border-b border-slate-800/70 bg-[#0e1625]/70">
                        <th className="py-2.5 px-4 text-left">#</th>
                        <th className="py-2.5 px-3 text-left">Clube / Técnico</th>
                        <th className="py-2.5 px-2 text-center">Tática</th>
                        <th className="py-2.5 px-2 text-center">FOR</th>
                        {activeRoom.status === 'lobby' ? (
                          <th className="py-2.5 px-4 text-right">Status</th>
                        ) : (
                          <>
                            <th className="py-2.5 px-2 text-center">J</th>
                            <th className="py-2.5 px-2 text-center">V</th>
                            <th className="py-2.5 px-2 text-center">E</th>
                            <th className="py-2.5 px-2 text-center">D</th>
                            <th className="py-2.5 px-2 text-center">SG</th>
                            <th className="py-2.5 px-4 text-right">PTS</th>
                          </>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {members.map((m, idx) => {
                        const club = state.clubs[m.clubId];
                        return (
                          <tr
                            key={m.uid}
                            className={`border-b border-slate-800/50 ${
                              m.uid === user.uid ? 'bg-emerald-500/8' : ''
                            }`}
                          >
                            <td className="py-2.5 px-4 font-mono-num text-slate-400">{idx + 1}</td>
                            <td className="py-2.5 px-3">
                              <div className="flex items-center gap-2.5">
                                <ClubCrest
                                  clubId={m.clubId}
                                  size={24}
                                  primaryColor={club?.primaryColor || m.clubColor}
                                  secondaryColor={club?.secondaryColor || '#ffffff'}
                                  accentColor={club?.accentColor || '#10b981'}
                                  abbr={m.clubAbbr}
                                  pattern={club?.crestPattern || 'solid_shield'}
                                />
                                <div>
                                  <div className="font-semibold text-white flex items-center gap-1.5">
                                    {m.clubName}
                                    {m.uid === activeRoom.hostUid && (
                                      <Crown className="w-3 h-3 text-amber-400" />
                                    )}
                                  </div>
                                  <div className="text-[10px] text-slate-400">{m.displayName}</div>
                                </div>
                              </div>
                            </td>
                            <td className="py-2.5 px-2 text-center font-mono text-slate-300">
                              {m.formation}
                            </td>
                            <td className="py-2.5 px-2 text-center font-mono-num text-sky-300">
                              {m.teamStrength}
                            </td>
                            {activeRoom.status === 'lobby' ? (
                              <td className="py-2.5 px-4 text-right">
                                <span
                                  className={`text-[11px] font-semibold ${
                                    m.ready ? 'text-emerald-400' : 'text-amber-400'
                                  }`}
                                >
                                  {m.ready ? 'Pronto' : 'Ajustando'}
                                </span>
                              </td>
                            ) : (
                              <>
                                <td className="py-2.5 px-2 text-center font-mono-num">{m.played}</td>
                                <td className="py-2.5 px-2 text-center font-mono-num text-emerald-400">{m.won}</td>
                                <td className="py-2.5 px-2 text-center font-mono-num text-slate-300">{m.drawn}</td>
                                <td className="py-2.5 px-2 text-center font-mono-num text-rose-400">{m.lost}</td>
                                <td className="py-2.5 px-2 text-center font-mono-num">
                                  {m.goalsFor - m.goalsAgainst > 0 ? `+${m.goalsFor - m.goalsAgainst}` : m.goalsFor - m.goalsAgainst}
                                </td>
                                <td className="py-2.5 px-4 text-right font-mono-num font-bold text-white">
                                  {m.points}
                                </td>
                              </>
                            )}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Fixtures */}
              {activeRoom.status !== 'lobby' && (
                <div className="bg-[#0b1220] border border-slate-800/80 rounded-lg p-5 space-y-4">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-400" />
                    <h3 className="font-display text-base font-bold text-white">
                      Confrontos da Liga
                    </h3>
                  </div>
                  <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
                    {matchesByRound.map(([round, roundMatches]) => (
                      <div key={round} className="space-y-2">
                        <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                          Rodada {round}
                        </div>
                        {roundMatches.map((m) => {
                          const canPlay =
                            m.status === 'scheduled' &&
                            (m.homeUid === user.uid || m.awayUid === user.uid || isHost);
                          return (
                            <div
                              key={m.id}
                              className="bg-[#0e1625] border border-slate-800 rounded-md px-4 py-2.5 flex items-center justify-between gap-3"
                            >
                              <div className="flex-1 grid grid-cols-3 items-center text-xs gap-2">
                                <span className="text-right font-semibold text-white truncate">
                                  {m.homeClubName}
                                </span>
                                <span className="text-center font-mono-num font-bold text-sm text-emerald-300">
                                  {m.status === 'finished'
                                    ? `${m.homeGoals} x ${m.awayGoals}`
                                    : 'vs'}
                                </span>
                                <span className="text-left font-semibold text-white truncate">
                                  {m.awayClubName}
                                </span>
                              </div>
                              {canPlay ? (
                                <button
                                  onClick={() => handlePlayMatch(m)}
                                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold rounded transition-colors shrink-0 cursor-pointer"
                                >
                                  Jogar Online
                                </button>
                              ) : m.status === 'finished' ? (
                                <button
                                  onClick={() => setReportMatch(m)}
                                  className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-sky-300 text-[10px] font-semibold rounded transition-colors shrink-0 cursor-pointer"
                                >
                                  Ver lances
                                </button>
                              ) : (
                                <span className="text-[10px] text-slate-500 shrink-0">
                                  Aguardando
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: Live Chat */}
            <div className="xl:col-span-4 bg-[#0b1220] border border-slate-800/80 rounded-lg flex flex-col h-[500px]">
              <div className="px-4 py-3.5 border-b border-slate-800 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-sky-400" />
                <h3 className="font-display text-base font-bold text-white">
                  Chat da Sala
                </h3>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
                {messages.length === 0 ? (
                  <div className="text-xs text-slate-500 text-center py-8">
                    Nenhuma mensagem ainda. Mande um recado para os outros técnicos!
                  </div>
                ) : (
                  messages.map((msg) => {
                    const isMine = msg.senderUid === user.uid;
                    return (
                      <div
                        key={msg.id}
                        className={`rounded-lg px-3 py-2 text-xs max-w-[90%] ${
                          isMine
                            ? 'bg-emerald-600/20 border border-emerald-500/30 ml-auto'
                            : 'bg-[#0e1625] border border-slate-800'
                        }`}
                      >
                        <div className="text-[10px] text-slate-400 mb-0.5 flex items-center gap-1.5">
                          <span className="font-semibold text-slate-200">{msg.senderName}</span>
                          <span className="font-mono text-emerald-400">{msg.clubAbbr}</span>
                        </div>
                        <div className="text-slate-100 break-words">{msg.text}</div>
                      </div>
                    );
                  })
                )}
                <div ref={chatEndRef} />
              </div>
              <form
                onSubmit={handleSendChat}
                className="p-3 border-t border-slate-800 flex gap-2"
              >
                <input
                  type="text"
                  value={chatText}
                  onChange={(e) => setChatText(e.target.value)}
                  maxLength={240}
                  placeholder="Escrever mensagem..."
                  className="flex-1 px-3 py-2 bg-[#0e1625] border border-slate-700 rounded-md text-xs text-white focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="submit"
                  disabled={!chatText.trim()}
                  className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white rounded-md cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* LEADERBOARD TAB */}
      {subTab === 'ranking' && (
        <div className="bg-[#0b1220] border border-slate-800/80 rounded-lg overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" />
              <h3 className="font-display text-lg font-bold text-white">
                Ranking Global de Técnicos
              </h3>
            </div>
            <span className="text-[11px] text-slate-400">Top {leaderboard.length}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-[11px] text-slate-400 border-b border-slate-800 bg-[#0e1625]">
                  <th className="py-2.5 px-4 text-left">#</th>
                  <th className="py-2.5 px-3 text-left">Técnico</th>
                  <th className="py-2.5 px-3 text-left">Clube Favorito</th>
                  <th className="py-2.5 px-2 text-center">J</th>
                  <th className="py-2.5 px-2 text-center">V</th>
                  <th className="py-2.5 px-2 text-center">E</th>
                  <th className="py-2.5 px-2 text-center">D</th>
                  <th className="py-2.5 px-2 text-center">GP</th>
                  <th className="py-2.5 px-2 text-center">GC</th>
                  <th className="py-2.5 px-2 text-center">SG</th>
                  <th className="py-2.5 px-4 text-right">PTS</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.length === 0 ? (
                  <tr>
                    <td colSpan={11} className="py-10 text-center text-slate-500">
                      Nenhum técnico no ranking ainda. Jogue sua primeira partida online!
                    </td>
                  </tr>
                ) : (
                  leaderboard.map((p, idx) => (
                    <tr
                      key={p.userId}
                      className={`border-b border-slate-800/50 ${
                        p.userId === user.uid ? 'bg-emerald-500/10' : ''
                      }`}
                    >
                      <td className="py-2.5 px-4 font-mono-num text-amber-300 font-bold">
                        {idx + 1}
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-white">
                        {p.displayName}
                      </td>
                      <td className="py-2.5 px-3 text-slate-300">{p.favoriteClubName}</td>
                      <td className="py-2.5 px-2 text-center font-mono-num">{p.played}</td>
                      <td className="py-2.5 px-2 text-center font-mono-num text-emerald-400">{p.won}</td>
                      <td className="py-2.5 px-2 text-center font-mono-num text-slate-300">{p.drawn}</td>
                      <td className="py-2.5 px-2 text-center font-mono-num text-rose-400">{p.lost}</td>
                      <td className="py-2.5 px-2 text-center font-mono-num">{p.goalsFor}</td>
                      <td className="py-2.5 px-2 text-center font-mono-num">{p.goalsAgainst}</td>
                      <td className="py-2.5 px-2 text-center font-mono-num">
                        {p.goalsFor - p.goalsAgainst}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono-num font-bold text-white">
                        {p.points}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Live Match Simulation Modal */}
      {simModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#0b1220] border border-slate-700 rounded-xl p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                Partida Online · Rodada {simModal.match.round}
              </span>
              <span className="font-mono-num text-xs font-bold text-white bg-slate-800 px-2.5 py-0.5 rounded">
                {simModal.done ? 'FIM' : `${simModal.minute}'`}
              </span>
            </div>

            <div className="grid grid-cols-3 items-center text-center gap-3 py-3 bg-[#0e1625] rounded-lg border border-slate-800">
              <div>
                <div className="text-sm font-bold text-white">{simModal.home.clubName}</div>
                <div className="text-[10px] text-slate-400">{simModal.home.displayName}</div>
              </div>
              <div className="font-mono-num text-3xl font-bold text-emerald-400">
                {simModal.homeShown} : {simModal.awayShown}
              </div>
              <div>
                <div className="text-sm font-bold text-white">{simModal.away.clubName}</div>
                <div className="text-[10px] text-slate-400">{simModal.away.displayName}</div>
              </div>
            </div>

            <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 transition-all duration-150"
                style={{ width: `${Math.round((simModal.minute / 90) * 100)}%` }}
              />
            </div>

            <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1">
              {simModal.revealedEvents.length === 0 ? (
                <div className="text-xs text-slate-500 text-center py-4">
                  Bola rolando... aguardando lances importantes.
                </div>
              ) : (
                simModal.revealedEvents.map((ev, i) => (
                  <div
                    key={i}
                    className={`text-xs px-3 py-1.5 rounded ${
                      ev.includes('VAR ANULA')
                        ? 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                        : ev.includes('GOL')
                          ? 'bg-emerald-500/10 text-emerald-200 border border-emerald-500/30'
                          : 'bg-slate-800/60 text-slate-300'
                    }`}
                  >
                    {ev}
                  </div>
                ))
              )}
            </div>

            {simModal.done && (
              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] text-slate-400">
                  {simModal.saved ? 'Placar sincronizado na liga!' : 'Salvando resultado...'}
                </span>
                <button
                  onClick={() => setSimModal(null)}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-md cursor-pointer"
                >
                  Fechar
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Finished Online Match Highlights Modal */}
      {reportMatch && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setReportMatch(null)}
        >
          <div
            className="w-full max-w-lg bg-[#0b1220] border border-slate-700 rounded-xl p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                Relatório Online · Rodada {reportMatch.round}
              </span>
              <button
                onClick={() => setReportMatch(null)}
                className="p-1 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-3 items-center text-center gap-3 py-3 bg-[#0e1625] rounded-lg border border-slate-800">
              <div className="text-sm font-bold text-white truncate">{reportMatch.homeClubName}</div>
              <div className="font-mono-num text-3xl font-bold text-emerald-400">
                {reportMatch.homeGoals} : {reportMatch.awayGoals}
              </div>
              <div className="text-sm font-bold text-white truncate">{reportMatch.awayClubName}</div>
            </div>
            <div className="max-h-52 overflow-y-auto space-y-1.5 pr-1">
              {reportMatch.highlights && reportMatch.highlights.length > 0 ? (
                reportMatch.highlights.map((ev, i) => (
                  <div
                    key={i}
                    className={`text-xs px-3 py-1.5 rounded ${
                      ev.includes('VAR ANULA')
                        ? 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                        : ev.includes('GOL')
                          ? 'bg-emerald-500/10 text-emerald-200 border border-emerald-500/30'
                          : 'bg-slate-800/60 text-slate-300'
                    }`}
                  >
                    {ev}
                  </div>
                ))
              ) : (
                <div className="text-xs text-slate-500 text-center py-4">
                  Nenhum lance destacado registrado para esta partida.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
