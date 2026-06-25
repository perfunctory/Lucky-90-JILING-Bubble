import React from 'react';
import { ClaimRecord } from '../types';
import { sfx } from '../lib/audio';

interface ClaimHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  records: ClaimRecord[];
  onClearHistory?: () => void;
}

export const ClaimHistoryModal: React.FC<ClaimHistoryModalProps> = ({
  isOpen,
  onClose,
  records,
  onClearHistory,
}) => {
  if (!isOpen) return null;

  const getBadgeClass = (category: ClaimRecord['category']) => {
    switch (category) {
      case 'Daily Quest':
        return 'bg-pink-100 text-[#b60059] border-pink-200';
      case 'Daily Login':
        return 'bg-amber-100 text-[#8e4e00] border-amber-300';
      case 'Boss Defeat':
        return 'bg-purple-100 text-purple-900 border-purple-200';
      case 'Welcome Gift':
      default:
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
    }
  };

  const getIcon = (category: ClaimRecord['category']) => {
    switch (category) {
      case 'Daily Quest':
        return '🎯';
      case 'Daily Login':
        return '🎁';
      case 'Boss Defeat':
        return '👾';
      case 'Welcome Gift':
      default:
        return '👑';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs select-none animate-fade-in">
      <div
        className="bg-[#fff7f9] w-full max-w-lg rounded-3xl border-4 border-white shadow-2xl overflow-hidden flex flex-col max-h-[85vh] animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#ff2e95] via-[#e30071] to-[#b60059] p-5 text-white flex items-center justify-between shadow-md relative shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📜</span>
            <div>
              <h3 className="text-xl font-black tracking-tight leading-tight">Reward Claim Logs</h3>
              <p className="text-xs text-pink-100 font-medium">History of all claimed Sugar Coins & gifts</p>
            </div>
          </div>
          <button
            onClick={() => {
              sfx.tap();
              onClose();
            }}
            className="w-9 h-9 rounded-full bg-black/20 hover:bg-black/30 active:scale-95 text-white flex items-center justify-center font-black text-lg transition-all cursor-pointer border border-white/20"
          >
            ✕
          </button>
        </div>

        {/* Modal Body / Scrollable Logs List */}
        <div className="p-5 overflow-y-auto flex-1 space-y-3 no-scrollbar min-h-[250px]">
          {records.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-56 text-center text-gray-500 space-y-2">
              <span className="text-5xl opacity-40 mb-2">🪙</span>
              <p className="font-extrabold text-base text-[#5c3f46]">No Rewards Claimed Yet</p>
              <p className="text-xs max-w-xs opacity-80">
                Complete daily login streaks, finish daily popping quests, or defeat Giant Bosses to record rewards here!
              </p>
            </div>
          ) : (
            records.map((rec) => (
              <div
                key={rec.id}
                className="bg-white rounded-2xl p-3.5 border-2 border-pink-100/80 shadow-xs flex items-center justify-between gap-3 hover:border-pink-300 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="w-10 h-10 rounded-xl bg-pink-50 flex items-center justify-center text-2xl shrink-0 border border-pink-100 shadow-inner">
                    {getIcon(rec.category)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`text-[9px] font-black uppercase px-2 py-0.2 rounded-full border ${getBadgeClass(rec.category)} shrink-0`}>
                        {rec.category}
                      </span>
                      <span className="text-[10px] text-gray-400 font-bold truncate">{rec.date}</span>
                    </div>
                    <p className="font-extrabold text-xs sm:text-sm text-gray-900 truncate">{rec.title}</p>
                  </div>
                </div>

                <div className="shrink-0 text-right bg-amber-50 px-3 py-1 rounded-xl border border-amber-200/80">
                  <span className="font-black text-sm sm:text-base text-[#8e4e00]">{rec.reward}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        {records.length > 0 && onClearHistory && (
          <div className="p-4 bg-white/60 border-t border-pink-100 flex items-center justify-between shrink-0">
            <span className="text-xs font-bold text-gray-500 pl-2">
              Showing {records.length} claim {records.length === 1 ? 'record' : 'records'}
            </span>
            <button
              onClick={() => {
                sfx.tap();
                onClearHistory();
              }}
              className="text-xs font-extrabold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3.5 py-1.5 rounded-xl border border-red-200 transition-all cursor-pointer"
            >
              Clear Logs
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
