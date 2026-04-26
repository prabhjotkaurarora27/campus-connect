import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { generateDemoTasks as generateDemoTasksApi, submitSampleTask as submitSampleTaskApi } from '../services/api';
import { Play, Settings, Copy, AlertCircle, CheckCircle2, Zap, Video } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [demoData, setDemoData] = useState(null);
  const [message, setMessage] = useState('');
  const [selectedTask, setSelectedTask] = useState(null);
  const [submittingTask, setSubmittingTask] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  // Check if user is admin
  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-bg-dark via-bg-darker to-bg-darkest">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="card glass border-l-4 border-red-500 flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-xl font-bold mb-2">Access Denied</h2>
              <p className="text-text-secondary">Only administrators can access this dashboard.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const generateDemoTasks = async () => {
    try {
      setLoading(true);
      setMessage('');
      const response = await generateDemoTasksApi();
      setDemoData(response.data);
      setMessage('Demo tasks generated successfully!');
    } catch (error) {
      setMessage(`Error: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const submitSampleTask = async (taskId) => {
    try {
      setSubmittingTask(true);
      const response = await submitSampleTaskApi(taskId);
      setMessage(`✅ ${response.data.message} AI Score: ${response.data.aiScore}/100`);
      setSelectedTask(null);
    } catch (error) {
      setMessage(`Error: ${error.response?.data?.message || error.message}`);
    } finally {
      setSubmittingTask(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg-dark via-bg-darker to-bg-darkest">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-3 flex items-center gap-3">
            <Settings className="w-8 h-8 text-accent-blue" />
            Admin Dashboard - Demo Setup
          </h1>
          <p className="text-text-secondary">Create demo tasks for screen recording demonstrations</p>
        </div>

        {/* Main Demo Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Demo Generator Card */}
          <div className="lg:col-span-2 card glass border-t-2 border-accent-blue">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Generate Demo Environment</h2>
                <p className="text-text-secondary">One-click setup: Creates demo user (alice@campus.demo) with 4 sample tasks</p>
              </div>
              <Play className="w-8 h-8 text-accent-blue flex-shrink-0" />
            </div>

            <button
              onClick={generateDemoTasks}
              disabled={loading}
              className={`w-full py-4 px-6 rounded-lg font-bold text-lg transition-all flex items-center justify-center gap-2 ${
                loading
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-accent-blue to-accent-purple hover:from-accent-blue/80 hover:to-accent-purple/80'
              }`}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5" />
                  Generate Demo Tasks
                </>
              )}
            </button>

            {message && (
              <div className={`mt-4 p-4 rounded-lg flex items-start gap-3 ${
                message.includes('Error') 
                  ? 'bg-red-500/20 border border-red-500/50' 
                  : 'bg-green-500/20 border border-green-500/50'
              }`}>
                {message.includes('Error') ? (
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                )}
                <p className="text-sm">{message}</p>
              </div>
            )}
          </div>

          {/* Quick Guide Card */}
          <div className="card glass bg-gradient-to-br from-accent-blue/10 to-accent-purple/10 border-l-4 border-accent-blue">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Video className="w-5 h-5 text-accent-blue" />
              Screen Recording Tips
            </h3>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li className="flex gap-2">
                <span className="text-accent-blue font-bold">1.</span>
                <span>Generate demo tasks using button above</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent-blue font-bold">2.</span>
                <span>Login as alice@campus.demo</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent-blue font-bold">3.</span>
                <span>Submit sample task with AI eval</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent-blue font-bold">4.</span>
                <span>Record workflow with ScreenFlow</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Demo Data Section */}
        {demoData && (
          <>
            {/* Alice Credentials */}
            <div className="card glass mb-8 border-l-4 border-accent-purple">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-accent-purple" />
                Alice Demo Account Credentials
              </h2>
              <div className="space-y-4">
                <div className="bg-bg-darker/50 p-4 rounded-lg flex items-center justify-between">
                  <div>
                    <p className="text-text-secondary text-sm">Email</p>
                    <p className="font-mono text-lg">{demoData.loginCredentials.email}</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(demoData.loginCredentials.email)}
                    className="p-2 hover:bg-accent-blue/20 rounded-lg transition-colors"
                  >
                    <Copy className="w-5 h-5" />
                  </button>
                </div>
                <div className="bg-bg-darker/50 p-4 rounded-lg flex items-center justify-between">
                  <div>
                    <p className="text-text-secondary text-sm">Password</p>
                    <p className="font-mono text-lg">{demoData.loginCredentials.password}</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(demoData.loginCredentials.password)}
                    className="p-2 hover:bg-accent-blue/20 rounded-lg transition-colors"
                  >
                    <Copy className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Demo Tasks */}
            <div className="card glass">
              <h2 className="text-2xl font-bold mb-6">Demo Tasks Ready for Submission</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {demoData.demoTasks.map((task) => (
                  <div 
                    key={task._id} 
                    className="bg-bg-darker/50 p-4 rounded-lg border border-bg-lighter hover:border-accent-blue transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-lg">{task.title}</h3>
                        <div className="flex gap-2 mt-2">
                          <span className="text-xs bg-accent-blue/20 text-accent-blue px-2 py-1 rounded">
                            {task.category.replace('_', ' ')}
                          </span>
                          <span className="text-xs bg-accent-purple/20 text-accent-purple px-2 py-1 rounded">
                            {task.points} pts
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-text-secondary text-sm mb-4 line-clamp-2">{task.description}</p>
                    <button
                      onClick={() => {
                        setSelectedTask(task._id);
                        submitSampleTask(task._id);
                      }}
                      disabled={submittingTask}
                      className="w-full py-2 px-4 bg-accent-blue/20 text-accent-blue rounded-lg hover:bg-accent-blue/30 transition-colors disabled:opacity-50 font-semibold"
                    >
                      {submittingTask && selectedTask === task._id ? 'Submitting...' : 'Submit Sample'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Screen Recording Tools Guide */}
        <div className="mt-12 card glass border-t-2 border-accent-blue/50">
          <h2 className="text-2xl font-bold mb-6">🎬 Screen Recording Tools & Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-lg mb-3 text-accent-purple">macOS Options</h3>
              <ul className="space-y-3 text-sm text-text-secondary">
                <li className="flex gap-2">
                  <span className="text-accent-purple">→</span>
                  <span><strong>Built-in:</strong> Cmd+Shift+5 (QuickTime/Screenshot)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent-purple">→</span>
                  <span><strong>ScreenFlow:</strong> Pro tool for smooth recordings ($99)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent-purple">→</span>
                  <span><strong>OBS Studio:</strong> Free, open-source, powerful</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-3 text-accent-purple">Recording Tips</h3>
              <ul className="space-y-3 text-sm text-text-secondary">
                <li className="flex gap-2">
                  <span className="text-accent-purple">→</span>
                  <span>Use 1920x1080 resolution for best quality</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent-purple">→</span>
                  <span>Record at 30fps for smooth workflow demo</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent-purple">→</span>
                  <span>Add narration with external mic for clarity</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
