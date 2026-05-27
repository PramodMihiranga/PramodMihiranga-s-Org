import { Github, Linkedin, Twitter, BookOpen, Mail } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { useProfile } from '../context/ProfileContext';

export function Header() {
  const { profile } = useProfile();

  return (
    <GlassCard delay={0.1} className="flex flex-col items-center text-center w-full max-w-2xl mx-auto pt-8">
      <div className="relative mb-8">
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full p-1 border border-neutral-800 relative z-10 mx-auto">
          <div className="w-full h-full rounded-full bg-neutral-900 flex items-center justify-center overflow-hidden">
            <img 
              src={profile.imageUrl} 
              alt="Profile" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=400&auto=format&fit=crop';
              }}
            />
          </div>
        </div>
      </div>
      
      <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-3">{profile.name}</h1>
      <p className="text-neutral-400 text-lg md:text-xl font-light mb-6">
        {profile.title}
      </p>
      
      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-neutral-400 text-sm mb-8">
        <span className="flex items-center gap-2"><BookOpen size={16} /> {profile.university}</span>
        <a href={`mailto:${profile.email}`} className="flex items-center gap-2 hover:text-white transition-colors"><Mail size={16} /> Contact</a>
      </div>
      
      <div className="flex justify-center gap-6 w-full">
        {[Github, Linkedin, Twitter].map((Icon, idx) => (
          <a key={idx} href="#" className="p-2.5 text-neutral-500 hover:text-white hover:bg-neutral-900 rounded-full transition-all">
            <Icon size={20} strokeWidth={1.5} />
          </a>
        ))}
      </div>
    </GlassCard>
  );
}
