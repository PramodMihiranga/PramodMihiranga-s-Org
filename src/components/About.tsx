import { GlassCard } from './GlassCard';
import { useProfile } from '../context/ProfileContext';

export function About() {
  const { profile } = useProfile();

  return (
    <GlassCard delay={0.2} className="w-full">
      <h2 className="text-lg font-semibold text-white mb-6 uppercase tracking-wider text-center md:text-left">About</h2>
      <div className="space-y-6 text-neutral-300 font-light leading-relaxed text-base md:text-lg text-center md:text-left">
        {profile.about.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>
    </GlassCard>
  );
}
