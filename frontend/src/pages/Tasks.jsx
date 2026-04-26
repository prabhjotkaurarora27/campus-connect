import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { 
  fetchTasks, 
  createTask, 
  submitTask, 
  approveTask, 
  rejectTask 
} from '../services/api';
import { 
  Plus, 
  Calendar, 
  Clock, 
  ExternalLink, 
  CheckCircle, 
  XCircle, 
  Send,
  Sparkles,
  Info,
  ChevronRight,
  TrendingUp,
  Image as ImageIcon
} from 'lucide-react';

const AIScorePanel = ({ score, feedback, breakdown }) => {
  if (score === null || score === undefined) return null;

  return (
    <div className="mt-6 p-6 rounded-2xl bg-bg-primary border border-accent-purple/20 relative overflow-hidden animate-fade-in shadow-2xl">
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent-purple/5 blur-3xl pointer-events-none"></div>
      
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-accent-purple" />
          <h4 className="text-lg font-bold">AI Evaluation Result</h4>
        </div>
        <div className="flex items-center justify-center w-14 h-14 rounded-full bg-accent-purple/10 border-4 border-accent-purple/20 text-accent-purple font-black text-xl shadow-lg glow-purple">
          {score}
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold uppercase tracking-wider mb-1 text-text-secondary">
            <span>Description Quality</span>
            <span>{breakdown?.descriptionQuality || 0}/30</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill bg-accent-purple" style={{ width: `${(breakdown?.descriptionQuality / 30) * 100}%` }}></div>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold uppercase tracking-wider mb-1 text-text-secondary">
            <span>Keyword Richness</span>
            <span>{breakdown?.keywordRichness || 0}/25</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill bg-accent-cyan" style={{ width: `${(breakdown?.keywordRichness / 25) * 100}%` }}></div>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold uppercase tracking-wider mb-1 text-text-secondary">
            <span>Proof Authenticity</span>
            <span>{breakdown?.proofProvided || 0}/20</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill bg-accent-green" style={{ width: `${(breakdown?.proofProvided / 20) * 100}%` }}></div>
          </div>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-accent-purple/5 border border-white/5">
        <div className="flex gap-3">
          <Info className="w-5 h-5 text-accent-purple shrink-0" />
          <p className="text-sm text-text-secondary italic leading-relaxed">
            {feedback}
          </p>
        </div>
      </div>
    </div>
  );
};

const Tasks = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Modals state
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  
  // Forms state
  const [createForm, setCreateForm] = useState({ title: '', description: '', points: 50, category: 'social_media', deadline: '' });
  const [submitForm, setSubmitForm] = useState({ proofUrl: '', proofDescription: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const { data } = await fetchTasks();
      setTasks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await createTask(createForm);
      setShowCreateModal(false);
      loadTasks();
      setCreateForm({ title: '', description: '', points: 50, category: 'social_media', deadline: '' });
    } catch (err) { alert(err.response?.data?.message || 'Error creating task'); }
  };

  const handleSubmitProof = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitTask(selectedTask._id, submitForm);
      setShowSubmitModal(false);
      loadTasks();
      setSubmitForm({ proofUrl: '', proofDescription: '' });
    } catch (err) { alert(err.response?.data?.message || 'Error submitting proof'); }
    finally { setSubmitting(false); }
  };

  const handleApprove = async (id) => {
    try {
      setTasks(prev => prev.map(t => t._id === id ? { ...t, status: 'approving...' } : t));
      const { data } = await approveTask(id);
      loadTasks();
      alert(`Task approved! AI Score: ${data.aiResult.score}. Points awarded: ${data.pointsAwarded}`);
    } catch (err) { 
      loadTasks();
      alert(err.response?.data?.message || 'Approval failed'); 
    }
  };

  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold mb-1">Collaborative Tasks</h1>
            <p className="text-text-secondary">Track, submit, and get rewarded for your contributions.</p>
          </div>
          {user?.role === 'admin' && (
            <button className="btn-primary" onClick={() => setShowCreateModal(true)}>
              <Plus className="w-5 h-5" />
              <span>Create Task</span>
            </button>
          )}
        </header>

        {isLoading ? (
          <div className="flex items-center justify-center py-20"><div className="spinner"></div></div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {tasks.map((task) => (
              <div key={task._id} className="card glass flex flex-col group animate-fade-in">
                <div className="flex items-start justify-between mb-4">
                  <div className={`badge ${
                    task.status === 'pending' ? 'badge-pending' : 
                    task.status === 'submitted' ? 'badge-submitted' : 
                    task.status === 'approved' ? 'badge-approved' : 'badge-rejected'
                  }`}>
                    {task.status.toUpperCase()}
                  </div>
                  <div className="flex items-center gap-2 text-accent-purple font-bold">
                    <TrendingUp className="w-4 h-4" />
                    <span>{task.points} pts</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-accent-purple transition-colors">{task.title}</h3>
                <p className="text-text-secondary text-sm mb-6 line-clamp-2 leading-relaxed">{task.description}</p>

                <div className="mt-auto space-y-4">
                  <div className="flex items-center gap-6 text-xs text-text-muted border-t border-white/5 pt-4">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      {task.deadline ? new Date(task.deadline).toLocaleDateString() : 'No deadline'}
                    </div>
                    <div className="flex items-center gap-1.5 font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      {task.category.replace('_', ' ')}
                    </div>
                  </div>

                  {user.role === 'ambassador' && task.status === 'pending' && (
                    <button 
                      onClick={() => { setSelectedTask(task); setShowSubmitModal(true); }}
                      className="w-full btn-primary justify-center bg-transparent border border-accent-purple text-accent-purple hover:bg-accent-purple hover:text-white"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Proof</span>
                    </button>
                  )}

                  {user.role === 'admin' && task.status === 'submitted' && (
                    <div className="flex gap-3">
                      <button 
                        onClick={() => handleApprove(task._id)}
                        className="flex-1 btn-success flex items-center justify-center gap-2"
                        disabled={task.status === 'approving...'}
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>AI Review & Approve</span>
                      </button>
                      <button 
                        onClick={async () => { await rejectTask(task._id, 'Requirements not met'); loadTasks(); }}
                        className="p-2.5 rounded-lg border border-accent-rose text-accent-rose hover:bg-accent-rose/10 transition-colors"
                      >
                        <XCircle className="w-5 h-5" />
                      </button>
                    </div>
                  )}

                  {task.status === 'approved' && (
                    <AIScorePanel 
                      score={task.aiScore} 
                      feedback={task.aiFeedback} 
                      breakdown={task.aiBreakdown} 
                    />
                  )}

                  {task.status === 'submitted' && (
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5 mt-4">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-3 flex items-center gap-2">
                        <Info className="w-3.5 h-3.5" />
                        Ambassador Proof
                      </h4>
                      <p className="text-sm text-text-secondary line-clamp-3 italic mb-3">"{task.proof.description}"</p>
                      {task.proof.url && (
                        <a 
                          href={task.proof.url} 
                          target="_blank" 
                          rel="noreferrer"
                          className="text-xs text-accent-cyan flex items-center gap-1.5 hover:underline"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          View Documented Link
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Create Task Modal */}
        {showCreateModal && (
          <div className="modal-overlay">
            <div className="modal">
              <h2 className="text-2xl font-bold mb-2">Create New Task</h2>
              <p className="text-text-secondary text-sm mb-6">Specify rewards and requirements for ambassadors.</p>
              <form onSubmit={handleCreateTask} className="space-y-4">
                <input 
                  className="input" placeholder="Task Title" required
                  value={createForm.title} onChange={e => setCreateForm({...createForm, title: e.target.value})}
                />
                <textarea 
                  className="input min-h-[100px]" placeholder="Detailed Description" required
                  value={createForm.description} onChange={e => setCreateForm({...createForm, description: e.target.value})}
                />
                <div className="grid grid-cols-2 gap-4">
                  <select 
                    className="input" 
                    value={createForm.category} onChange={e => setCreateForm({...createForm, category: e.target.value})}
                  >
                    <option value="social_media">Social Media</option>
                    <option value="event">Event</option>
                    <option value="outreach">Outreach</option>
                    <option value="content">Content</option>
                    <option value="recruitment">Recruitment</option>
                  </select>
                  <input 
                    type="number" className="input" placeholder="Points" 
                    value={createForm.points} onChange={e => setCreateForm({...createForm, points: e.target.value})}
                  />
                </div>
                <input 
                  type="date" className="input" 
                  value={createForm.deadline} onChange={e => setCreateForm({...createForm, deadline: e.target.value})}
                />
                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setShowCreateModal(false)} className="btn-secondary flex-1">Cancel</button>
                  <button type="submit" className="btn-primary flex-1">Launch Task</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Submit Proof Modal */}
        {showSubmitModal && (
          <div className="modal-overlay">
            <div className="modal">
              <h2 className="text-2xl font-bold mb-2">Submit Proof</h2>
              <p className="text-text-secondary text-sm mb-6">Submissions are evaluated by our AI for accuracy and engagement.</p>
              <form onSubmit={handleSubmitProof} className="space-y-4">
                <div>
                  <label className="text-xs font-bold uppercase text-text-muted mb-1.5 block">Evidence Link</label>
                  <input 
                    className="input" placeholder="URL to social post, drive folder, etc." required
                    value={submitForm.proofUrl} onChange={e => setSubmitForm({...submitForm, proofUrl: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-text-muted mb-1.5 block">Contribution Summary</label>
                  <textarea 
                    className="input min-h-[120px]" placeholder="Describe what you achieved and the impact..." required
                    value={submitForm.proofDescription} onChange={e => setSubmitForm({...submitForm, proofDescription: e.target.value})}
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setShowSubmitModal(false)} className="btn-secondary flex-1">Discard</button>
                  <button type="submit" disabled={submitting} className="btn-primary flex-1">
                    {submitting ? 'Analyzing...' : 'Send to Review'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Tasks;
