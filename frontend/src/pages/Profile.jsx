import React from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { 
  User as UserIcon, 
  Mail, 
  Shield, 
  MapPin, 
  Award, 
  Star,
  Activity,
  ChevronRight
} from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();

  const badgeConfig = {
    first_task: { label: 'First Task', emoji: '🎯', color: 'bg-green-500/20 text-green-500 border-green-500/20' },
    five_tasks: { label: 'Task Warrior', emoji: '⚡', color: 'bg-blue-500/20 text-blue-500 border-blue-500/20' },
    ten_tasks: { label: 'Top Performer', emoji: '🏆', color: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/20' },
    streak_3: { label: 'On Fire', emoji: '🔥', color: 'bg-orange-500/20 text-orange-500 border-orange-500/20' },
    points_100: { label: 'Century Club', emoji: '💎', color: 'bg-purple-500/20 text-purple-500 border-purple-500/20' },
    points_500: { label: 'Elite Ambassador', emoji: '👑', color: 'bg-cyan-500/20 text-cyan-500 border-cyan-500/20' },
  };

  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <header className="mb-10">
          <h1 className="text-3xl font-bold mb-1">My Performance</h1>
          <p className="text-text-secondary">Your personal growth and achievements within CampusConnect.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl">
          {/* Main Profile Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="card glass p-8 flex flex-col items-center border-accent-purple/20 relative overflow-hidden">
               <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-accent-purple via-accent-violet to-accent-cyan"></div>
               <div className="w-24 h-24 rounded-3xl bg-accent-purple/10 border-2 border-accent-purple/30 flex items-center justify-center text-3xl font-black text-accent-purple mb-6 shadow-xl glow-purple">
                 {user?.name?.[0]?.toUpperCase()}
               </div>
               <h2 className="text-2xl font-bold mb-1">{user?.name}</h2>
               <p className="text-accent-purple font-semibold text-sm uppercase tracking-widest mb-6">{user?.role}</p>
               
               <div className="w-full space-y-4 border-t border-white/5 pt-6">
                 <div className="flex items-center gap-3 text-text-secondary">
                   <Mail className="w-4 h-4" />
                   <span className="text-sm">{user?.email}</span>
                 </div>
                 <div className="flex items-center gap-3 text-text-secondary">
                   <Shield className="w-4 h-4" />
                   <span className="text-sm">Verified Ambassador</span>
                 </div>
                 <div className="flex items-center gap-3 text-text-secondary">
                   <MapPin className="w-4 h-4" />
                   <span className="text-sm">Main Campus</span>
                 </div>
               </div>
            </div>

            <div className="card glass p-6 bg-accent-purple/5">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold flex items-center gap-2">
                  <Star className="w-4 h-4 text-accent-amber" />
                  Stats Summary
                </h3>
              </div>
              <div className="space-y-4">
                 <div className="flex justify-between items-center">
                   <span className="text-sm text-text-secondary">Global Rank</span>
                   <span className="font-bold text-accent-cyan">#14</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="text-sm text-text-secondary">Avg. AI Score</span>
                   <span className="font-bold text-accent-green">86.4</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="text-sm text-text-secondary">Contribution Score</span>
                   <span className="font-bold text-accent-purple">High</span>
                 </div>
              </div>
            </div>
          </div>

          {/* Achievements & Badges */}
          <div className="lg:col-span-2 space-y-8">
            <div className="card glass p-8">
               <div className="flex items-center gap-2 mb-8">
                 <Award className="w-6 h-6 text-accent-purple" />
                 <h3 className="text-xl font-bold">Badge Showcase</h3>
               </div>
               
               <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                 {Object.keys(badgeConfig).map((key) => {
                   const config = badgeConfig[key];
                   const isUnlocked = user?.badges?.includes(key);
                   
                   return (
                     <div 
                       key={key} 
                       className={`flex flex-col items-center p-6 rounded-2xl border transition-all duration-300 relative group cursor-default ${
                         isUnlocked 
                         ? `glass-light border-white/10 ${config.color.split(' ')[2]} shadow-lg hover:-translate-y-1` 
                         : 'bg-white/5 border-dashed border-white/5 opacity-40'
                       }`}
                     >
                       {!isUnlocked && <div className="absolute inset-0 bg-bg-primary/20 backdrop-grayscale rounded-2xl"></div>}
                       <div className={`text-4xl mb-3 ${isUnlocked ? 'animate-pulse-slow' : ''}`}>
                         {config.emoji}
                       </div>
                       <span className={`text-xs font-black uppercase tracking-wider text-center ${isUnlocked ? 'text-text-primary' : 'text-text-muted'}`}>
                         {config.label}
                       </span>
                     </div>
                   );
                 })}
               </div>
            </div>

            <div className="card glass p-8">
              <div className="flex items-center gap-2 mb-6">
                <Activity className="w-6 h-6 text-accent-cyan" />
                <h3 className="text-xl font-bold">Growth Path</h3>
              </div>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold">Status: Diamond Tier</span>
                    <span className="text-xs text-text-muted">740/1000 XP</span>
                  </div>
                  <div className="progress-bar w-full h-3">
                    <div className="progress-fill bg-gradient-to-r from-accent-purple to-accent-cyan" style={{ width: '74%' }}></div>
                  </div>
                </div>
                
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between group cursor-pointer hover:border-accent-purple/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-accent-cyan/10 flex items-center justify-center text-accent-cyan">
                      <Star className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Unlock "Campus Veteran" Title</p>
                      <p className="text-xs text-text-muted">Reach 1000 total points</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-text-muted group-hover:text-accent-purple group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
