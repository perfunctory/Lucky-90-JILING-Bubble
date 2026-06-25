import React from 'react';
import { sfx } from '../lib/audio';

export interface PersonalRecordItem {
  id: string;
  score: number;
  modeName: string;
  date: string;
}

interface LeaderboardTabProps {
  playerScore: number;
  historyRecords: PersonalRecordItem[];
}

export const LeaderboardTab: React.FC<LeaderboardTabProps> = ({ playerScore, historyRecords }) => {
  // Combine current live score if playing or latest runs, sort by score descending
  const sortedRecords = [...historyRecords].sort((a, b) => b.score - a.score);
  const bestScore = sortedRecords.length > 0 ? sortedRecords[0].score : playerScore;

  return (
    <main className="h-[calc(100vh-130px)] pt-20 pb-2 px-4 max-w-xl mx-auto flex flex-col select-none overflow-hidden font-sans">
      {/* Background Atmosphere Glows */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-400/15 rounded-full blur-[100px]"></div>
      </div>

      <header className="text-center shrink-0 mb-3">
        <span className="text-[10px] uppercase tracking-widest text-[#8e4e00] font-black bg-amber-100 px-3 py-0.5 rounded-full border border-amber-300 inline-block mb-1">
          Personal Hall of Fame
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-[#b60059] tracking-tight">My High Score Records</h2>
        <p className="text-xs text-[#5c3f46] font-medium mt-0.5">
          Tracking your personal best runs and score milestones
        </p>
      </header>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-2 gap-3 shrink-0 mb-3">
        <div className="bg-gradient-to-br from-amber-500 to-orange-500 text-white p-3.5 sm:p-4 rounded-2xl shadow-sm border-2 border-white/60 relative overflow-hidden">
          <span className="material-symbols-outlined absolute -right-2 -bottom-2 text-6xl text-white/15 pointer-events-none">
            emoji_events
          </span>
          <p className="text-[10px] font-bold uppercase tracking-wider text-amber-100">Personal Best</p>
          <h3 className="text-2xl sm:text-3xl font-black mt-0.5 tracking-tight">{bestScore.toLocaleString()}</h3>
        </div>

        <div className="bg-gradient-to-br from-[#e30071] to-[#b60059] text-white p-3.5 sm:p-4 rounded-2xl shadow-sm border-2 border-white/60 relative overflow-hidden">
          <span className="material-symbols-outlined absolute -right-2 -bottom-2 text-6xl text-white/15 pointer-events-none">
            sports_esports
          </span>
          <p className="text-[10px] font-bold uppercase tracking-wider text-pink-100">Total Matches Played</p>
          <h3 className="text-2xl sm:text-3xl font-black mt-0.5 tracking-tight">{sortedRecords.length}</h3>
        </div>
      </div>

      {/* Personal Records Ranking List (Flex container with inner scroll) */}
      <div className="flex-1 flex flex-col min-h-0 bg-white/70 backdrop-blur-2xl p-4 rounded-3xl border-2 border-white/80 shadow-[0_10px_30px_rgba(186,0,92,0.1)] overflow-hidden">
        <h3 className="text-sm sm:text-base font-black text-[#1f1a1d] flex items-center gap-1.5 mb-3 border-b border-pink-100 pb-2.5 shrink-0">
          <span className="material-symbols-outlined text-[#b60059] text-lg">history_edu</span>
          <span>Historic High Scores (TOP {sortedRecords.length})</span>
        </h3>

        <div className="flex-1 overflow-y-auto space-y-2 pr-1 no-scrollbar">
          {sortedRecords.length === 0 ? (
            <div className="text-center py-10 text-[#5c3f46]">
              <span className="material-symbols-outlined text-4xl mb-2 opacity-50">auto_awesome_motion</span>
              <p className="font-bold text-xs">No records yet! Jump into Modes to start your first popping run.</p>
            </div>
          ) : (
            sortedRecords.map((record, index) => {
              const isTop1 = index === 0;
              const isTop2 = index === 1;
              const isTop3 = index === 2;

              return (
                <div
                  key={record.id}
                  onClick={() => sfx.tap()}
                  className={`flex items-center gap-3 p-3 rounded-2xl border transition-all cursor-pointer hover:scale-[1.01] shrink-0 ${
                    isTop1
                      ? 'bg-gradient-to-r from-amber-50 via-yellow-50 to-white border-amber-300 shadow-sm'
                      : isTop2
                      ? 'bg-slate-50 border-slate-300'
                      : isTop3
                      ? 'bg-orange-50/50 border-orange-200'
                      : 'bg-white/80 border-pink-100'
                  }`}
                >
                  {/* Rank Badge */}
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-black text-xs shrink-0 ${
                      isTop1
                        ? 'bg-gradient-to-tr from-amber-500 to-yellow-400 text-white shadow-md'
                        : isTop2
                        ? 'bg-gradient-to-tr from-slate-400 to-slate-300 text-white shadow-sm'
                        : isTop3
                        ? 'bg-gradient-to-tr from-amber-700 to-amber-500 text-white shadow-sm'
                        : 'bg-pink-100 text-[#b60059]'
                    }`}
                  >
                    {isTop1 ? '👑' : `#${index + 1}`}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-black text-[#1f1a1d] text-xs sm:text-sm truncate">{record.modeName}</span>
                      {isTop1 && (
                        <span className="text-[9px] bg-amber-500 text-white px-2 py-0.5 rounded-full font-bold">
                          BEST RUN
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#5c3f46] opacity-75 mt-0.5">{record.date}</p>
                  </div>

                  {/* Score */}
                  <div className="text-right">
                    <span className={`font-black text-base sm:text-lg ${isTop1 ? 'text-amber-600' : 'text-[#b60059]'}`}>
                      {record.score.toLocaleString()}
                    </span>
                    <p className="text-[9px] text-[#5c3f46] font-bold uppercase tracking-wider">PTS</p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </main>
  );
};
