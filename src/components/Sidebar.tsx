import {
  BarChart3,
  Globe,
  ListVideo,
  SearchCheck,
  Share2,
  TrendingUp,
  X,
} from 'lucide-react';
import type { Language, WorkspaceSection } from '../types/growth';
import type { CopyBundle } from '../i18n/translations';

interface SidebarProps {
  activeSection: WorkspaceSection;
  onSelectSection: (section: WorkspaceSection) => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  copy: CopyBundle;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  activeCount: number;
}

const NAV_ITEMS: { id: WorkspaceSection; icon: typeof TrendingUp }[] = [
  { id: 'campaigns', icon: TrendingUp },
  { id: 'analyzer', icon: SearchCheck },
  { id: 'autoshare', icon: Share2 },
  { id: 'watchhub', icon: ListVideo },
  { id: 'simulator', icon: BarChart3 },
];

export function Sidebar({
  activeSection,
  onSelectSection,
  language,
  onChangeLanguage,
  copy,
  mobileOpen,
  onCloseMobile,
  activeCount,
}: SidebarProps) {
  const navContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      <div className="h-16 px-6 flex items-center justify-between border-b border-slate-200 shrink-0">
        <a
          href="#campaigns"
          onClick={(e) => {
            e.preventDefault();
            onSelectSection('campaigns');
            onCloseMobile();
          }}
          className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {copy.brand}
        </a>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation"
          className="lg:hidden p-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Workspace navigation" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(({ id, icon: Icon }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                onSelectSection(id);
                onCloseMobile();
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                isActive
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{copy.nav[id]}</span>
              </span>
              {id === 'campaigns' && (
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'text-slate-300' : 'text-slate-400'
                  }`}
                >
                  {activeCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200 shrink-0">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
          <Globe className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{copy.languageLabel}</span>
        </div>
        <div
          role="group"
          aria-label={copy.languageLabel}
          className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg"
        >
          <button
            type="button"
            onClick={() => onChangeLanguage('en')}
            aria-pressed={language === 'en'}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              language === 'en'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => onChangeLanguage('si')}
            aria-pressed={language === 'si'}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              language === 'si'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            සිංහල
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-[248px] shrink-0 h-screen sticky top-0">
        {navContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-[264px] max-w-[85vw] h-full z-10">{navContent}</aside>
        </div>
      )}
    </>
  );
}
