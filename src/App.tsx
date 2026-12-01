import { useEffect, useState } from 'react';
import { Menu, Plus } from 'lucide-react';
import type { Campaign, Language, ShareChannel, WorkspaceSection } from './types/growth';
import { TRANSLATIONS } from './i18n/translations';
import {
  loadCampaigns,
  loadLanguage,
  saveCampaigns,
  saveLanguage,
} from './data/seedCampaigns';
import { Sidebar } from './components/Sidebar';
import { CampaignsView } from './components/CampaignsView';
import { NewCampaignModal } from './components/NewCampaignModal';
import { AnalyzerView } from './components/AnalyzerView';
import { AutoShareView } from './components/AutoShareView';
import { WatchHubView } from './components/WatchHubView';
import { SimulatorView } from './components/SimulatorView';

export default function App() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(() => loadCampaigns());
  const [language, setLanguage] = useState<Language>(() => loadLanguage());
  const [activeSection, setActiveSection] = useState<WorkspaceSection>('campaigns');
  const [selectedShareCampaignId, setSelectedShareCampaignId] = useState<string | null>(null);
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const copy = TRANSLATIONS[language];

  useEffect(() => {
    saveCampaigns(campaigns);
  }, [campaigns]);

  useEffect(() => {
    saveLanguage(language);
    document.documentElement.lang = language === 'si' ? 'si' : 'en';
  }, [language]);

  const handleCreateCampaign = (campaign: Campaign) => {
    setCampaigns((prev) => [campaign, ...prev]);
    setSelectedShareCampaignId(campaign.id);
  };

  const handleAddFromAnalyzer = (campaign: Campaign) => {
    setCampaigns((prev) => [campaign, ...prev]);
    setSelectedShareCampaignId(campaign.id);
  };

  const handleLogViews = (id: string, delta: number) => {
    setCampaigns((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const nextViews = c.currentViews + delta;
        const nextStatus =
          nextViews >= c.targetViews && c.status !== 'paused' ? 'completed' : c.status;
        return { ...c, currentViews: nextViews, status: nextStatus };
      })
    );
  };

  const handleToggleStatus = (id: string) => {
    setCampaigns((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const nextStatus = c.status === 'active' ? 'paused' : 'active';
        return { ...c, status: nextStatus };
      })
    );
  };

  const handleDeleteCampaign = (id: string) => {
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
  };

  const handleToggleChannelDone = (campaignId: string, channel: ShareChannel) => {
    setCampaigns((prev) =>
      prev.map((c) => {
        if (c.id !== campaignId) return c;
        const exists = c.completedChannels.includes(channel);
        const completedChannels = exists
          ? c.completedChannels.filter((ch) => ch !== channel)
          : [...c.completedChannels, channel];
        return { ...c, completedChannels };
      })
    );
  };

  const handleOpenShareKit = (id: string) => {
    setSelectedShareCampaignId(id);
    setActiveSection('autoshare');
  };

  const activeCampaignCount = campaigns.filter((c) => c.status === 'active').length;

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] text-slate-900">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        language={language}
        onChangeLanguage={setLanguage}
        copy={copy}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
        activeCount={activeCampaignCount}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar Contract: Contextual Breadcrumb on left, 1 primary action on right */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation"
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm min-w-0">
              <span className="font-semibold text-slate-900 lg:font-normal lg:text-slate-400 whitespace-nowrap">
                {copy.brand}
              </span>
              <span className="text-slate-300" aria-hidden="true">
                /
              </span>
              <span className="font-medium text-slate-900 truncate">
                {copy.nav[activeSection]}
              </span>
            </nav>
          </div>

          <button
            type="button"
            onClick={() => setNewModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            {copy.newCampaignBtn}
          </button>
        </header>

        <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {activeSection === 'campaigns' && (
            <CampaignsView
              campaigns={campaigns}
              copy={copy}
              onOpenNewModal={() => setNewModalOpen(true)}
              onLogViews={handleLogViews}
              onToggleStatus={handleToggleStatus}
              onDeleteCampaign={handleDeleteCampaign}
              onOpenShareKit={handleOpenShareKit}
            />
          )}

          {activeSection === 'analyzer' && (
            <AnalyzerView
              copy={copy}
              language={language}
              onAddCampaign={handleAddFromAnalyzer}
            />
          )}

          {activeSection === 'autoshare' && (
            <AutoShareView
              campaigns={campaigns}
              selectedCampaignId={selectedShareCampaignId}
              onSelectCampaign={setSelectedShareCampaignId}
              onToggleChannelDone={handleToggleChannelDone}
              copy={copy}
              language={language}
            />
          )}

          {activeSection === 'watchhub' && <WatchHubView campaigns={campaigns} copy={copy} />}

          {activeSection === 'simulator' && <SimulatorView copy={copy} />}
        </main>
      </div>

      <NewCampaignModal
        open={newModalOpen}
        onClose={() => setNewModalOpen(false)}
        onCreate={handleCreateCampaign}
        copy={copy}
      />
    </div>
  );
}
