import React from 'react';
import { TabType } from '../types';
import { sfx } from '../lib/audio';

interface BottomNavbarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const BottomNavbar: React.FC<BottomNavbarProps> = ({ activeTab, onTabChange }) => {
  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: 'modes', label: 'Modes', icon: 'sports_esports' },
    { id: 'skins', label: 'Skins', icon: 'palette' },
    { id: 'leaders', label: 'Records', icon: 'emoji_events' },
    { id: 'upgrades', label: 'Upgrades', icon: 'upgrade' },
    { id: 'profile', label: 'Menu', icon: 'menu' },
  ];

  return (
    <footer className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 bg-[#fff7f9]/95 backdrop-blur-[20px] rounded-t-2xl border-t border-white/60 shadow-[0_-8px_30px_rgba(186,0,92,0.12)]">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => {
              sfx.tap();
              onTabChange(tab.id);
            }}
            className={`flex flex-col items-center justify-center transition-all duration-300 ease-out py-1.5 px-3 rounded-full cursor-pointer select-none ${
              isActive
                ? 'bg-[#b60059] text-white shadow-[0_6px_20px_rgba(186,0,92,0.45)] scale-110 -translate-y-1'
                : 'text-[#5c3f46] opacity-75 hover:opacity-100 hover:scale-105'
            }`}
          >
            <span
              className="material-symbols-outlined text-2xl transition-transform duration-200"
              style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
            >
              {tab.icon}
            </span>
            <span className={`text-[11px] font-bold mt-0.5 tracking-tight ${isActive ? 'text-white font-extrabold' : ''}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </footer>
  );
};
