import { GlassCard } from './GlassCard';
import { useProfile } from '../context/ProfileContext';

export function Education() {
  const { profile } = useProfile();

  return (
    <GlassCard className="h-full w-full" delay={0.3}>
      <h2 className="text-lg font-semibold text-white mb-8 uppercase tracking-wider">Education</h2>
      <div className="space-y-8">
        {profile.education.map((item) => (
          <div key={item.id} className="relative pl-6 border-l border-neutral-800 before:absolute before:left-[-5px] before:top-2 before:w-2 before:h-2 before:bg-neutral-600 before:rounded-full">
            <div className="text-sm font-medium text-neutral-500 mb-1">{item.period}</div>
            <div className="text-base font-medium text-neutral-200">{item.degree}</div>
            <div className="text-sm text-neutral-400 mt-1">{item.institution}</div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
