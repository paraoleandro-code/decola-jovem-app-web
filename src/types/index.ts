export interface UserProfile {
  name: string;
  age: number;
  city: string;
  education: string;
  interests: string[];
  availability: string;
  experiences: string;
}

export interface TrilhaProgress {
  descobrirPotencial: boolean;
  curriculoCampeao: boolean;
  falaConvence: boolean;
  radarVagas: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface DailyTask {
  id: string;
  title: string;
  completed: boolean;
}

export type AppView = 
  | 'onboarding' 
  | 'profile-form' 
  | 'dashboard' 
  | 'trilha' 
  | 'simulator' 
  | 'glossary' 
  | 'stories'
  | 'rights';
