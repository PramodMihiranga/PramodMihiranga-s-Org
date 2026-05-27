import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export interface ProfileData {
  name: string;
  title: string;
  university: string;
  email: string;
  imageUrl: string;
  about: string[];
  education: EducationItem[];
  skills: SkillCategory[];
}

const defaultProfile: ProfileData = {
  name: "Alex Thorne",
  title: "Lead Systems Architect",
  university: "Global Nexus University",
  email: "alex@nexus.net",
  imageUrl: "/futuristic_avatar.png",
  about: [
    "I am a digital architect forged in the neon-lit depths of the modern web. With an unyielding passion for clean code and immersive user experiences, I bridge the gap between complex engineering and elegant design.",
    "Bridging the gap between raw compute and human intuition. My work focuses on building low-latency systems that empower users to interact with complex data in real-time. I believe the future of software lies in invisible complexity and visceral simplicity."
  ],
  education: [
    {
      id: "edu1",
      period: "2024 - 2026",
      degree: "Master of Cybernetics & AI",
      institution: "Neo-Tokyo Institute of Technology",
      description: "Focus on neural network architectures, quantum computing algorithms, and symbiotic human-machine interfaces."
    },
    {
      id: "edu2",
      period: "2020 - 2024",
      degree: "B.S. in Computer Science",
      institution: "Global Nexus University",
      description: "Specialized in distributed systems, cryptography, and advanced data structures. Graduated with Honors."
    }
  ],
  skills: [
    {
      id: "skill1",
      title: "Core Protocols",
      skills: ["TypeScript", "Rust", "Go", "Python"]
    },
    {
      id: "skill2",
      title: "Frontend Architectures",
      skills: ["React / Next.js", "WebGL / Three.js", "Tailwind CSS", "Motion"]
    },
    {
      id: "skill3",
      title: "Data Synapses",
      skills: ["PostgreSQL", "Redis", "MongoDB", "GraphQL"]
    },
    {
      id: "skill4",
      title: "Infrastructure & Cloud",
      skills: ["AWS", "Docker / Kubernetes", "Terraform", "CI/CD"]
    },
    {
      id: "skill5",
      title: "Machine Learning",
      skills: ["TensorFlow", "PyTorch", "LLM Integration", "RAG"]
    },
    {
      id: "skill6",
      title: "Cyber Security",
      skills: ["Cryptography", "Pentesting", "Zero Trust", "OAuth2"]
    }
  ]
};

interface ProfileContextType {
  profile: ProfileData;
  updateProfile: (newData: ProfileData) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<ProfileData>(defaultProfile);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(' Thorne_ProfileData');
    if (saved) {
      try {
        setProfile(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse profile data", e);
      }
    }
    setIsLoaded(true);
  }, []);

  const updateProfile = (newData: ProfileData) => {
    setProfile(newData);
    localStorage.setItem(' Thorne_ProfileData', JSON.stringify(newData));
  };

  if (!isLoaded) return null;

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
}
