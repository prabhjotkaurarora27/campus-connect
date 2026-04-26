import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { getTaskStats } from '../services/api';
import { 
  Plus, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  Flame, 
  Zap,
  Target
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const StatCard = ({ title, value, icon: Icon, colorClass, delay }) => (
  <div 
    className={`card glass relative overflow-hidden animate-slide-up group`}
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-5 group-hover:scale-150 transition-transform duration-500 ${colorClass.split(' ')[0]}`}></div>
    <div className="flex items-start justify-between">
      <div>
        <p className="text-text-secondary text-sm font-medium mb-1">{title}</p>
        <h3 className="text-3xl font-bold">{value}</h3>
      </div>
      <div className={`p-3 rounded-xl ${colorClass}`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await getTaskStats();
        setStats(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const chartData = {
    labels: stats.map(s => s.date),
    datasets: [
      {
        label: 'Approved Tasks',
        data: stats.map(s => s.count),
        backgroundColor: 'rgba(124, 58, 237, 0.6)',
        borderColor: '#7c3aed',
        borderWidth: 1,
        borderRadius: 8,
        hoverBackgroundColor: '#a855f7',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#111827',
        titleColor: '#f9fafb',
        bodyColor: '#9ca3af',
        borderColor: '#1f2937',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 12,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#6b7280' },
      },
      x: {
        grid: { display: false },
        ticks: { color: '#6b7280' },
      },
    },
  };

  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold mb-1">Welcome back, {user?.name.split(' ')[0]}! 👋</h1>
            <p className="text-text-secondary">Here's what's happening with your campus network today.</p>
          </div>
          {user?.role === 'admin' && (
            <button className="btn-primary" onClick={() => window.location.href='/tasks'}>
              <Plus className="w-5 h-5" />
              <span>Create New Task</span>
            </button>
          )}
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard 
            title="Total Points" 
            value={user?.points || 0} 
            icon={Zap} 
            colorClass="bg-accent-purple/20 text-accent-purple" 
            delay={0}
          />
          <StatCard 
            title="Completed Tasks" 
            value={user?.role === 'admin' ? '42' : '12'} 
            icon={CheckCircle2} 
            colorClass="bg-accent-green/20 text-accent-green" 
            delay={100}
          />
          <StatCard 
            title="Active Streak" 
            value={`${user?.streak || 0} days`} 
            icon={Flame} 
            colorClass="bg-accent-amber/20 text-accent-amber" 
            delay={200}
          />
          <StatCard 
            title="Badges Earned" 
            value={user?.badges?.length || 0} 
            icon={TrendingUp} 
            colorClass="bg-accent-cyan/20 text-accent-cyan" 
            delay={300}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="card glass p-6">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-bold">Activity Overview</h3>
                <div className="flex gap-2">
                  <span className="w-3 h-3 rounded-full bg-accent-purple flex items-center"></span>
                  <span className="text-xs text-text-muted">Daily Tasks Completed</span>
                </div>
              </div>
              <div className="h-[300px]">
                {loading ? (
                  <div className="h-full flex items-center justify-center">
                    <div className="spinner"></div>
                  </div>
                ) : (
                  <Bar data={chartData} options={chartOptions} />
                )}
              </div>
            </div>

            {user?.role === 'ambassador' && (
              <div className="card glass-light border-accent-purple/20 relative overflow-hidden group">
                <div className="absolute right-0 top-0 w-32 h-32 bg-accent-purple/10 blur-3xl group-hover:bg-accent-purple/20 transition-all duration-700"></div>
                <div className="flex items-center gap-6 p-2">
                  <div className="w-16 h-16 rounded-2xl bg-accent-purple/20 flex items-center justify-center text-accent-purple shrink-0 shadow-lg glow-purple">
                    <Target className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">AI Recommendation</h4>
                    <p className="text-text-secondary text-sm">
                      Based on your activity, posting to <span className="text-accent-cyan">LinkedIn</span> this week could boost your reach by <span className="text-accent-green font-bold">+24%</span>.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="card glass p-6">
              <h3 className="text-lg font-bold mb-6">Recent Badges</h3>
              <div className="space-y-4">
                {user?.badges && user.badges.length > 0 ? (
                  user.badges.slice(-4).reverse().map((badge, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/5 hover:border-accent-purple/30 transition-all cursor-default">
                      <div className="text-2xl">
                        {badge.includes('first') ? '🎯' : badge.includes('warrior') ? '⚡' : badge.includes('club') ? '💎' : '🏆'}
                      </div>
                      <span className="text-sm font-semibold text-text-primary capitalize">{badge.replace('_', ' ')}</span>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-text-muted text-sm italic">Finish your first task to earn a badge!</p>
                  </div>
                )}
              </div>
              <button 
                onClick={() => window.location.href='/profile'}
                className="w-full mt-6 text-sm text-accent-purple font-medium hover:underline flex items-center justify-center gap-2"
              >
                View all achievement
              </button>
            </div>

            <div className="card glass p-6 bg-gradient-to-br from-accent-purple/5 to-transparent border-accent-purple/10">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-5 h-5 text-accent-amber" />
                <h3 className="text-lg font-bold">Smart Insights</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex gap-3 text-sm text-text-secondary">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-green mt-1.5 shrink-0"></div>
                  <span>You're in the <span className="text-accent-green font-semibold">top 8%</span> of ambassadors this month.</span>
                </li>
                <li className="flex gap-3 text-sm text-text-secondary">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-amber mt-1.5 shrink-0"></div>
                  <span>Your content engagement is up by <span className="text-accent-amber font-semibold">12.5%</span>.</span>
                </li>
                <li className="flex gap-3 text-sm text-text-secondary">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-purple mt-1.5 shrink-0"></div>
                  <span>Complete <span className="text-accent-purple font-semibold">2 more</span> tasks to hit your weekly goal.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
