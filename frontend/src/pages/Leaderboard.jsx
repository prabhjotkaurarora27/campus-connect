import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { fetchLeaderboard } from '../services/api';
import { Trophy, Medal, Star, ArrowUpRight, Flame } from 'lucide-react';

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaders();
  }, []);

  const loadLeaders = async () => {
    try {
      const { data } = await fetchLeaderboard();
      setLeaders(data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const topThree = leaders.slice(0, 3);
  const remaining = leaders.slice(3);

  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <header className="mb-10 text-center md:text-left">
          <h1 className="text-3xl font-bold mb-1">Campus Standings</h1>
          <p className="text-text-secondary">Recognizing our top impact-makers and community leaders.</p>
        </header>

        {loading ? (
          <div className="flex items-center justify-center py-20"><div className="spinner"></div></div>
        ) : (
          <div className="space-y-12">
            {/* Podium */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end max-w-4xl mx-auto py-10 px-4">
              {/* 2nd Place */}
              {topThree[1] && (
                <div className="order-2 md:order-1 flex flex-col items-center animate-slide-up" style={{ animationDelay: '100ms' }}>
                  <div className="relative mb-4">
                    <div className="w-20 h-20 rounded-full border-4 border-slate-400 p-1">
                      <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-xl font-bold text-slate-400 border border-slate-400/30">
                        {topThree[1].name[0]}
                      </div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-slate-400 flex items-center justify-center text-white font-bold shadow-lg">2</div>
                  </div>
                  <h3 className="font-bold text-lg mb-1 truncate max-w-[150px]">{topThree[1].name}</h3>
                  <div className="badge badge-pending mb-4">{topThree[1].points} pts</div>
                  <div className="w-full h-32 bg-gradient-to-t from-slate-900 to-slate-800 rounded-t-3xl border-x border-t border-slate-400/20 shadow-xl"></div>
                </div>
              )}

              {/* 1st Place */}
              {topThree[0] && (
                <div className="order-1 md:order-2 flex flex-col items-center animate-slide-up">
                  <Trophy className="w-10 h-10 text-accent-amber mb-4 drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
                  <div className="relative mb-4 scale-110">
                    <div className="w-24 h-24 rounded-full border-4 border-accent-amber p-1 glow-amber">
                      <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-2xl font-bold text-accent-amber border border-accent-amber/30">
                        {topThree[0].name[0]}
                      </div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-accent-amber flex items-center justify-center text-white font-bold shadow-lg animate-bounce">1</div>
                  </div>
                  <h3 className="font-bold text-xl mb-1 truncate max-w-[180px]">{topThree[0].name}</h3>
                  <div className="badge border-accent-amber text-accent-amber bg-accent-amber/10 mb-4">{topThree[0].points} pts</div>
                  <div className="w-full h-48 bg-gradient-to-t from-slate-900 to-slate-800 rounded-t-3xl border-x border-t border-accent-amber/30 shadow-[0_-20px_50px_rgba(245,158,11,0.1)]"></div>
                </div>
              )}

              {/* 3rd Place */}
              {topThree[2] && (
                <div className="order-3 flex flex-col items-center animate-slide-up" style={{ animationDelay: '200ms' }}>
                  <div className="relative mb-4">
                    <div className="w-16 h-16 rounded-full border-4 border-amber-700 p-1">
                      <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center font-bold text-amber-700 border border-amber-700/30">
                        {topThree[2].name[0]}
                      </div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-amber-700 flex items-center justify-center text-white font-bold shadow-lg">3</div>
                  </div>
                  <h3 className="font-bold text-lg mb-1 truncate max-w-[150px]">{topThree[2].name}</h3>
                  <div className="badge border-amber-700 text-amber-700 bg-amber-700/10 mb-4">{topThree[2].points} pts</div>
                  <div className="w-full h-24 bg-gradient-to-t from-slate-900 to-slate-800 rounded-t-3xl border-x border-t border-amber-700/20 shadow-xl"></div>
                </div>
              )}
            </div>

            {/* Table */}
            <div className="max-w-5xl mx-auto">
              <div className="card glass p-0 overflow-hidden">
                <div className="grid grid-cols-12 bg-white/5 p-4 text-xs font-bold uppercase tracking-widest text-text-muted">
                  <div className="col-span-1 text-center font-black">Rank</div>
                  <div className="col-span-5 px-4 font-black">Ambassador</div>
                  <div className="col-span-2 text-center font-black">Points</div>
                  <div className="col-span-2 text-center font-black">Streak</div>
                  <div className="col-span-2 px-4 font-black">Latest Badges</div>
                </div>
                <div className="divide-y divide-white/5">
                  {leaders.map((u, i) => (
                    <div key={u.id} className="grid grid-cols-12 p-4 items-center hover:bg-white/[0.02] transition-colors group">
                      <div className="col-span-1 text-center font-bold text-text-secondary group-hover:text-text-primary">
                        #{i + 1}
                      </div>
                      <div className="col-span-5 px-4 flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-sm font-bold border border-white/10">
                          {u.name[0]}
                        </div>
                        <div>
                          <p className="font-bold group-hover:text-accent-purple transition-colors">{u.name}</p>
                        </div>
                      </div>
                      <div className="col-span-2 text-center flex items-center justify-center">
                        <div className="px-3 py-1 rounded-lg bg-accent-purple/10 text-accent-purple font-black text-sm">
                          {u.points}
                        </div>
                      </div>
                      <div className="col-span-2 text-center flex items-center justify-center text-accent-amber font-bold gap-1.5">
                        <Flame className="w-4 h-4" />
                        {u.streak}
                      </div>
                      <div className="col-span-2 px-4 flex gap-1.5">
                        {u.badges?.slice(0, 3).map((b, bi) => (
                          <span key={bi} className="text-xl filter grayscale group-hover:grayscale-0 transition-all cursor-default" title={b}>
                            {b.includes('first') ? '🎯' : b.includes('warrior') ? '⚡' : b.includes('club') ? '💎' : '🏆'}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Leaderboard;
