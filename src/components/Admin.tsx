import { useState } from 'react';
import { useProfile, ProfileData } from '../context/ProfileContext';
import { GlassCard } from './GlassCard';
import { Settings, Save, ArrowLeft, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export function Admin() {
  const { profile, updateProfile } = useProfile();
  const [formData, setFormData] = useState<ProfileData>(profile);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSave = () => {
    updateProfile(formData);
    navigate('/');
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isAuthenticated) {
    const handleLogin = (e: React.FormEvent) => {
      e.preventDefault();
      // Simple hardcoded password for demonstration
      if (password === 'admin123' || password === 'admin') {
        setIsAuthenticated(true);
      } else {
        alert('Incorrect password. Try "admin123"');
      }
    };

    return (
      <div className="max-w-md mx-auto w-full flex flex-col items-center mt-20">
        <GlassCard className="w-full bg-[#111111] p-8 border border-neutral-800 rounded-2xl flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-neutral-900 flex items-center justify-center mb-6">
            <Lock className="text-neutral-400" size={24} />
          </div>
          <h2 className="text-xl font-semibold text-white mb-2 tracking-wider">Admin Access</h2>
          <p className="text-neutral-500 text-sm mb-8">Enter the secure passcode to continue.</p>
          
          <form onSubmit={handleLogin} className="w-full flex flex-col gap-4">
            <input 
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="bg-transparent border border-neutral-800 rounded-lg p-4 text-white focus:outline-none focus:border-neutral-500 transition-colors w-full text-center text-2xl tracking-[0.5em] font-mono"
              autoFocus
            />
            <button 
              type="submit"
              className="bg-white text-black hover:bg-neutral-200 px-6 py-4 rounded-xl transition-all text-sm font-semibold w-full uppercase tracking-widest mt-2"
            >
              Authenticate
            </button>
          </form>
          <Link to="/" className="text-neutral-600 hover:text-neutral-400 transition-colors text-xs mt-8 uppercase tracking-widest font-medium">Return to Profile</Link>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto w-full flex flex-col items-center mb-20">
      <GlassCard className="w-full bg-[#111111] p-8 border border-neutral-800 rounded-2xl">
        <div className="flex items-center justify-between mb-10 pb-6 border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <Settings className="text-neutral-300" size={24} />
            <h1 className="text-xl font-semibold text-white tracking-wider">Admin Settings</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors text-sm font-medium">
              <ArrowLeft size={16} /> Back
            </Link>
            <button 
              onClick={handleSave}
              className="flex items-center gap-2 bg-white text-black hover:bg-neutral-200 px-5 py-2.5 rounded-full transition-all text-sm font-semibold"
            >
              <Save size={16} /> Save
            </button>
          </div>
        </div>

        <div className="space-y-6 text-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Full Name</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="bg-transparent border border-neutral-800 rounded-lg p-3 text-white focus:outline-none focus:border-neutral-500 transition-colors"
                placeholder="Your Name"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Title/Role</label>
              <input 
                type="text" 
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                className="bg-transparent border border-neutral-800 rounded-lg p-3 text-white focus:outline-none focus:border-neutral-500 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wider text-neutral-500 font-medium">University / Institution</label>
              <input 
                type="text" 
                value={formData.university}
                onChange={e => setFormData({ ...formData, university: e.target.value })}
                className="bg-transparent border border-neutral-800 rounded-lg p-3 text-white focus:outline-none focus:border-neutral-500 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Email Address</label>
              <input 
                type="email" 
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="bg-transparent border border-neutral-800 rounded-lg p-3 text-white focus:outline-none focus:border-neutral-500 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2">
               <label className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Profile Image</label>
               <input 
                 type="file" 
                 accept="image/*"
                 onChange={handleImageChange}
                 className="bg-transparent border border-neutral-800 rounded-lg p-2 text-neutral-400 file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-white file:text-black hover:file:bg-neutral-200 cursor-pointer text-sm"
               />
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <label className="text-xs uppercase tracking-wider text-neutral-500 font-medium">About (One paragraph per line)</label>
            <textarea 
              rows={5}
              value={formData.about.join('\n')}
              onChange={e => setFormData({ ...formData, about: e.target.value.split('\n') })}
              className="bg-transparent border border-neutral-800 rounded-lg p-3 text-white focus:outline-none focus:border-neutral-500 transition-colors leading-relaxed"
            />
          </div>
          
          <div className="flex flex-col gap-4 mt-8 pt-8 border-t border-neutral-800">
            <h3 className="text-sm font-medium text-white uppercase tracking-wider mb-2">Technical Skills Configuration</h3>
            {formData.skills.map((cat, catIdx) => (
              <div key={cat.id} className="bg-neutral-900/50 p-5 rounded-xl border border-neutral-800 flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-neutral-800 pb-3">
                  <input 
                    type="text"
                    value={cat.title}
                    onChange={e => {
                      const newSkills = [...formData.skills];
                      newSkills[catIdx].title = e.target.value;
                      setFormData({ ...formData, skills: newSkills });
                    }}
                    className="bg-transparent text-white font-semibold focus:outline-none focus:border-neutral-500 w-2/3"
                    placeholder="Category Name"
                  />
                  <button 
                     onClick={() => {
                       const newSkills = formData.skills.filter((_, i) => i !== catIdx);
                       setFormData({ ...formData, skills: newSkills });
                     }}
                     className="text-neutral-500 hover:text-red-400 transition-colors text-xs font-semibold uppercase tracking-wider"
                  >
                    Remove
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-semibold">Skills (Comma separated)</label>
                  <input 
                    type="text"
                    value={cat.skills.join(', ')}
                    onChange={e => {
                      const newSkills = [...formData.skills];
                      newSkills[catIdx].skills = e.target.value.split(',').map(s => s.trim()).filter(s => s);
                      setFormData({ ...formData, skills: newSkills });
                    }}
                    className="bg-transparent border border-neutral-800 rounded-lg p-3 text-neutral-300 text-sm focus:outline-none focus:border-neutral-500 transition-colors"
                    placeholder="E.g. React, Node.js, TypeScript"
                  />
                </div>
              </div>
            ))}
            <button 
              onClick={() => {
                setFormData({
                  ...formData, 
                  skills: [...formData.skills, { id: `skill-${Date.now()}`, title: 'New Category', skills: [] }]
                });
              }}
              className="border border-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-900 py-4 rounded-xl transition-colors text-sm font-semibold uppercase tracking-wider border-dashed mt-2"
            >
              + Add Skill Category
            </button>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
