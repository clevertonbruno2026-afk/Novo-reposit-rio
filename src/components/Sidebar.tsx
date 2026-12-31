import React from 'react';
import { ActiveTab, Club, ManagerProfile } from '../types/fm';
import { ClubCrest } from './ClubCrest';
import {
  ArrowLeftRight,
  Briefcase,
  Calendar,
  Compass,
  Dumbbell,
  Globe2,
  Home,
  LogOut,
  Save,
  Shield,
  Sparkles,
  Trophy,
  Users,
  Wallet,
  Wifi,
} from 'lucide-react';

interface SidebarProps {
  club: Club;
  manager: ManagerProfile;
  activeTab: ActiveTab;
  unreadCount: number;
  isUnemployed?: boolean;
  onSelectTab: (tab: ActiveTab) => void;
  onSaveGame: () => void;
  onExitToMenu: () => void;
}

interface NavItem {
  id: ActiveTab;
  label: string;
  icon: React.FC<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Início', icon: Home },
  { id: 'elenco', label: 'Elenco', icon: Users },
  { id: 'taticas', label: 'Táticas', icon: Shield },
  { id: 'calendario', label: 'Calendário', icon: Calendar },
  { id: 'transferencias', label: 'Transferências', icon: ArrowLeftRight },
  { id: 'olheiros', label: 'Olheiros', icon: Compass },
  { id: 'treinamento', label: 'Treinamento', icon: Dumbbell },
  { id: 'competicoes', label: 'Competições', icon: Trophy },
  { id: 'selecoes', label: 'Seleções', icon: Globe2 },
  { id: 'empregos', label: 'Empregos', icon: Briefcase },
  { id: 'financas', label: 'Finanças', icon: Wallet },
  { id: 'base', label: 'Base Sub-20', icon: Sparkles },
  { id: 'online', label: 'Online', icon: Wifi },
];

export const Sidebar: React.FC<SidebarProps> = ({
  club,
  manager,
  activeTab,
  unreadCount,
  isUnemployed,
  onSelectTab,
  onSaveGame,
  onExitToMenu,
}) => {
  return (
    <aside className="w-[236px] shrink-0 bg-[#0b1220] border-r border-slate-800/80 flex flex-col h-screen sticky top-0 select-none">
      {/* Club Header */}
      <div className="px-4 py-4 border-b border-slate-800/80 flex items-center gap-3">
        {isUnemployed ? (
          <>
            <div className="w-[42px] h-[42px] rounded-md bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
              <Briefcase className="w-5 h-5 text-amber-400" />
            </div>
            <div className="min-w-0">
              <div className="font-display text-lg font-bold text-amber-300 leading-tight truncate">
                Livre no Mercado
              </div>
              <div className="text-[11px] text-slate-400 truncate mt-0.5">
                Procurando novo clube
              </div>
            </div>
          </>
        ) : (
          <>
            <ClubCrest
              clubId={club.id}
              size={42}
              primaryColor={club.primaryColor}
              secondaryColor={club.secondaryColor}
              accentColor={club.accentColor}
              abbr={club.abbr}
              pattern={club.crestPattern}
            />
            <div className="min-w-0">
              <div className="font-display text-lg font-bold text-white leading-tight truncate">
                {club.shortName}
              </div>
              <div className="text-[11px] text-slate-400 truncate mt-0.5">
                {club.city}{club.state ? `-${club.state}` : ''} · Est. {club.founded}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2.5 space-y-0.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-emerald-600/18 text-emerald-300'
                  : 'text-slate-400 hover:bg-slate-800/55 hover:text-slate-100'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-emerald-400' : 'text-slate-500'}`} />
                <span className="truncate">{item.label}</span>
              </span>
              {item.id === 'inicio' && unreadCount > 0 && (
                <span className="font-mono-num text-[11px] font-semibold text-emerald-300 shrink-0">
                  {unreadCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Manager footer */}
      <div className="p-3 border-t border-slate-800/80 space-y-2.5">
        <div className="flex items-center gap-2.5 px-1">
          <img
            src="/src/assets/images/manager_portrait_default_1798630830251.jpg"
            alt={manager.name}
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-md object-cover border border-slate-700 shrink-0"
          />
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-100 truncate">
              {manager.name}
            </div>
            <div className="text-[11px] text-slate-400 truncate">
              Técnico · {manager.style}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            onClick={onSaveGame}
            className="flex items-center justify-center gap-1.5 px-2 py-1.5 bg-slate-800/70 hover:bg-slate-700/80 text-slate-200 text-[11px] font-medium rounded transition-colors cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            Salvar
          </button>
          <button
            onClick={onExitToMenu}
            className="flex items-center justify-center gap-1.5 px-2 py-1.5 bg-slate-800/70 hover:bg-slate-700/80 text-slate-300 text-[11px] font-medium rounded transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Trocar
          </button>
        </div>
      </div>
    </aside>
  );
};
