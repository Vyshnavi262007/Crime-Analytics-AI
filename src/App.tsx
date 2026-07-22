/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { HeroSection } from './components/HeroSection';
import { AiAssistant } from './components/AiAssistant';
import { CrimeAnalytics } from './components/CrimeAnalytics';
import { CriminalNetwork } from './components/CriminalNetwork';
import { HotspotMap } from './components/HotspotMap';
import { FinancialCrime } from './components/FinancialCrime';
import { CrimeForecasting } from './components/CrimeForecasting';
import { InvestigatorSupport } from './components/InvestigatorSupport';
import { ExplainableAi } from './components/ExplainableAi';
import { AdminDashboard } from './components/AdminDashboard';
import { WatchDemoModal } from './components/WatchDemoModal';
import { Footer } from './components/Footer';

import { NavigationTab, Role, Language } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('home');
  const [currentRole, setCurrentRole] = useState<Role>('Investigator');
  const [language, setLanguage] = useState<Language>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [demoModalOpen, setDemoModalOpen] = useState<boolean>(false);

  const handleLanguageToggle = () => {
    setLanguage((prev) => (prev === 'en' ? 'kn' : 'en'));
  };

  const handleQuickSearch = (query: string) => {
    setActiveTab('assistant');
  };

  return (
    <div className="min-h-screen bg-[#060b1c] text-slate-100 font-sans selection:bg-cyan-500 selection:text-black flex flex-col">
      {/* Header Bar */}
      <Header
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
        language={language}
        onLanguageToggle={handleLanguageToggle}
        onQuickSearch={handleQuickSearch}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onOpenDemo={() => setDemoModalOpen(true)}
      />

      {/* Main Content Layout with Sidebar */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 space-x-6">
        {/* Navigation Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          language={language}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />

        {/* Dynamic View Viewports */}
        <main className="flex-1 min-w-0">
          {activeTab === 'home' && (
            <HeroSection
              onNavigate={setActiveTab}
              language={language}
              onOpenDemo={() => setDemoModalOpen(true)}
            />
          )}

          {activeTab === 'assistant' && (
            <AiAssistant
              language={language}
              currentRole={currentRole}
            />
          )}

          {activeTab === 'analytics' && (
            <CrimeAnalytics language={language} />
          )}

          {activeTab === 'network' && (
            <CriminalNetwork language={language} />
          )}

          {activeTab === 'hotspots' && (
            <HotspotMap language={language} />
          )}

          {activeTab === 'financial' && (
            <FinancialCrime language={language} />
          )}

          {activeTab === 'forecasting' && (
            <CrimeForecasting language={language} />
          )}

          {activeTab === 'profiling' && (
            <InvestigatorSupport language={language} />
          )}

          {activeTab === 'xai' && (
            <ExplainableAi language={language} />
          )}

          {activeTab === 'admin' && (
            <AdminDashboard language={language} />
          )}
        </main>
      </div>

      {/* Footer */}
      <Footer language={language} />

      {/* Interactive Watch Demo Simulation Modal */}
      <WatchDemoModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
      />
    </div>
  );
}
