import { GlassCard } from './GlassCard';
import { useProfile } from '../context/ProfileContext';

export function Skills() {
  const { profile } = useProfile();

  return (
    <GlassCard className="h-full w-full" delay={0.4}>
      <h2 className="text-lg font-semibold text-white mb-8 uppercase tracking-wider">Skills</h2>
      <div className="flex flex-col gap-8">
        {profile.skills.map((category) => (
          <div key={category.id}>
            <h3 className="text-sm font-medium text-neutral-400 mb-3">{category.title}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, sIdx) => {
                return (
                  <span 
                    key={sIdx}
                    className="px-4 py-1.5 rounded-full text-xs font-medium bg-neutral-900 border border-neutral-800 text-neutral-300"
                  >
                    {skill}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
