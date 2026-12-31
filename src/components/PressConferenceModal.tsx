import React, { useMemo, useState } from 'react';
import { Club, SaveState } from '../types/fm';
import { Mic, X } from 'lucide-react';
import { ClubCrest } from './ClubCrest';

export interface PressConferenceResult {
  boardDelta: number;
  fanDelta: number;
  moraleDelta: number;
  headline: string;
  summary: string;
}

interface PressConferenceModalProps {
  state: SaveState;
  club: Club;
  onComplete: (result: PressConferenceResult) => void;
  onClose: () => void;
}

interface PressOption {
  tone: 'Confiante' | 'Cauteloso' | 'Agressivo';
  label: string;
  boardDelta: number;
  fanDelta: number;
  moraleDelta: number;
  quote: string;
}

interface PressQuestion {
  reporter: string;
  outlet: string;
  question: string;
  options: PressOption[];
}

export const PressConferenceModal: React.FC<PressConferenceModalProps> = ({
  state,
  club,
  onComplete,
  onClose,
}) => {
  const starPlayer = useMemo(() => {
    const squad = Object.values(state.players).filter((p) => p.clubId === club.id);
    return [...squad].sort((a, b) => b.overall - a.overall)[0];
  }, [state.players, club.id]);

  const rivalClub = state.clubs[club.rivalId];
  const lowBoard = club.boardConfidence < 45;

  const questions: PressQuestion[] = useMemo(
    () => [
      {
        reporter: 'Ricardo Mendes',
        outlet: 'Gazeta Esportiva',
        question: lowBoard
          ? `A pressão aumentou nos bastidores do ${club.shortName}. Como você responde às críticas sobre o trabalho recente?`
          : `O ${club.shortName} vive expectativa de grandes resultados na temporada ${state.seasonYear}. Até onde esse elenco pode chegar?`,
        options: [
          {
            tone: 'Confiante',
            label: 'Confio plenamente no grupo — vamos brigar no topo até o fim.',
            boardDelta: lowBoard ? 4 : 3,
            fanDelta: 4,
            moraleDelta: 4,
            quote: `"Confio no elenco e vamos lutar pelos objetivos maiores até a última rodada."`,
          },
          {
            tone: 'Cauteloso',
            label: 'Trabalhamos jogo a jogo, respeitando cada adversário.',
            boardDelta: 2,
            fanDelta: 1,
            moraleDelta: 2,
            quote: `"Nosso foco é evolução diária e pés no chão partida a partida."`,
          },
          {
            tone: 'Agressivo',
            label: 'Quem duvida deste time vai ter que engolir as críticas em campo.',
            boardDelta: lowBoard ? -2 : 1,
            fanDelta: 5,
            moraleDelta: 3,
            quote: `"Não aceitamos desconfiança barata. A resposta será dada dentro das quatro linhas."`,
          },
        ],
      },
      {
        reporter: 'Camila Freitas',
        outlet: 'Rádio Globo FM',
        question: starPlayer
          ? `${starPlayer.name} tem sido um dos principais nomes do ${club.shortName}. Qual o papel dele no seu esquema tático?`
          : `Qual tem sido o principal diferencial tático da equipe nos treinamentos desta semana?`,
        options: [
          {
            tone: 'Confiante',
            label: starPlayer
              ? `${starPlayer.name} é peça fundamental e decide jogos grandes.`
              : 'Temos intensidade e variação tática acima da média.',
            boardDelta: 2,
            fanDelta: 3,
            moraleDelta: 4,
            quote: starPlayer
              ? `"${starPlayer.name} tem qualidade rara e lidera nosso ataque com personalidade."`
              : `"Estamos construindo um time competitivo que propõe o jogo."`,
          },
          {
            tone: 'Cauteloso',
            label: 'A força real está no coletivo, ninguém ganha jogo sozinho.',
            boardDelta: 2,
            fanDelta: 2,
            moraleDelta: 3,
            quote: `"Individualidades decidem, mas é o sistema coletivo que sustenta os títulos."`,
          },
          {
            tone: 'Agressivo',
            label: 'Espero ainda mais entrega de todo mundo, inclusive das estrelas.',
            boardDelta: 1,
            fanDelta: 1,
            moraleDelta: -2,
            quote: `"Aqui ninguém tem cadeira cativa. Quero intensidade máxima de todos."`,
          },
        ],
      },
      {
        reporter: 'André Lopes',
        outlet: 'Esporte Interativo',
        question: rivalClub
          ? `A torcida sempre cobra atenção especial diante do rival ${rivalClub.shortName}. Você projeta reforços ou aposta na base?`
          : `Como está a busca por reforços no mercado nesta altura da temporada?`,
        options: [
          {
            tone: 'Confiante',
            label: 'Temos ótimos talentos na Base Sub-20 e um mercado bem mapeado.',
            boardDelta: 3,
            fanDelta: 3,
            moraleDelta: 2,
            quote: `"A base faz parte da identidade do clube, e estamos atentos a boas oportunidades."`,
          },
          {
            tone: 'Cauteloso',
            label: 'Não faremos loucuras financeiras; só vem quem realmente elevar o nível.',
            boardDelta: 4,
            fanDelta: 1,
            moraleDelta: 1,
            quote: `"Responsabilidade financeira vem primeiro; reforços só chegam com critério."`,
          },
          {
            tone: 'Agressivo',
            label: 'A diretoria sabe que precisamos investir se quisermos competir por taças.',
            boardDelta: -3,
            fanDelta: 5,
            moraleDelta: 2,
            quote: `"Se a ambição é levantar taças, precisamos de elenco forte e investimento."`,
          },
        ],
      },
    ],
    [club.shortName, lowBoard, rivalClub, starPlayer, state.seasonYear]
  );

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<PressOption[]>([]);

  const currentQ = questions[step];

  const handlePick = (opt: PressOption) => {
    const nextAnswers = [...answers, opt];
    if (step < questions.length - 1) {
      setAnswers(nextAnswers);
      setStep(step + 1);
      return;
    }

    const boardDelta = nextAnswers.reduce((s, a) => s + a.boardDelta, 0);
    const fanDelta = nextAnswers.reduce((s, a) => s + a.fanDelta, 0);
    const moraleDelta = nextAnswers.reduce((s, a) => s + a.moraleDelta, 0);
    const mainTone = nextAnswers[0].tone;

    const headline =
      mainTone === 'Agressivo'
        ? `${state.manager.name} sobe o tom em coletiva no ${club.shortName} e agita a torcida`
        : mainTone === 'Confiante'
        ? `${state.manager.name} projeta ambição alta no ${club.shortName}: "Vamos brigar no topo"`
        : `${state.manager.name} prega equilíbrio e pé no chão à frente do ${club.shortName}`;

    const summary = nextAnswers.map((a, idx) => `• ${questions[idx].outlet}: ${a.quote}`).join('\n');

    onComplete({
      boardDelta,
      fanDelta,
      moraleDelta,
      headline,
      summary,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="w-full max-w-[680px] bg-[#0e1625] border border-slate-700/80 rounded-lg overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#0b1220] border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center">
              <Mic className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-white leading-tight">
                Coletiva de Imprensa
              </h2>
              <div className="text-[11px] text-slate-400">
                Pergunta {step + 1} de {questions.length} · Sala de Imprensa · {club.shortName}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ClubCrest
              clubId={club.id}
              size={34}
              primaryColor={club.primaryColor}
              secondaryColor={club.secondaryColor}
              accentColor={club.accentColor}
              abbr={club.abbr}
              pattern={club.crestPattern}
            />
            <button
              onClick={onClose}
              className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {/* Progress */}
          <div className="flex items-center gap-1.5">
            {questions.map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 flex-1 rounded-full ${
                  idx < step ? 'bg-emerald-500' : idx === step ? 'bg-emerald-400' : 'bg-slate-800'
                }`}
              />
            ))}
          </div>

          <div className="bg-[#080d17] border border-slate-800 rounded-md p-4 space-y-1.5">
            <div className="text-[11px] font-semibold text-sky-400">
              {currentQ.reporter} · {currentQ.outlet}
            </div>
            <p className="text-sm text-slate-100 leading-relaxed">
              "{currentQ.question}"
            </p>
          </div>

          <div className="space-y-2.5">
            {currentQ.options.map((opt) => (
              <button
                key={opt.tone}
                onClick={() => handlePick(opt)}
                className="w-full text-left p-3.5 rounded-md bg-[#0b1220] hover:bg-[#152238] border border-slate-800 hover:border-emerald-500/50 transition-colors cursor-pointer space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-mono-num font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      opt.tone === 'Confiante'
                        ? 'bg-emerald-600/20 text-emerald-300'
                        : opt.tone === 'Cauteloso'
                        ? 'bg-sky-600/20 text-sky-300'
                        : 'bg-amber-600/20 text-amber-300'
                    }`}
                  >
                    {opt.tone}
                  </span>
                </div>
                <div className="text-xs text-slate-200 leading-relaxed">{opt.label}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
