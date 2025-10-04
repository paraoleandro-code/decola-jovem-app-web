import { useState, useEffect } from 'react';
import { Onboarding } from '@/components/Onboarding';
import { ProfileForm } from '@/components/ProfileForm';
import { Dashboard } from '@/components/Dashboard';
import { Navigation } from '@/components/Navigation';
import { TrilhaSelector } from '@/components/TrilhaSelector';
import { DescubraPotencial } from '@/components/trilha/DescubraPotencial';
import { CurriculoCampeao } from '@/components/trilha/CurriculoCampeao';
import { FalaConvence } from '@/components/trilha/FalaConvence';
import { RadarVagas } from '@/components/trilha/RadarVagas';
import { Simulator } from '@/components/Simulator';
import { Stories } from '@/components/Stories';
import { Glossary } from '@/components/Glossary';
import { Rights } from '@/components/Rights';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { UserProfile, TrilhaProgress, Achievement, AppView } from '@/types';
import confetti from 'canvas-confetti';
import { useToast } from '@/hooks/use-toast';

const initialProgress: TrilhaProgress = {
  descobrirPotencial: false,
  curriculoCampeao: false,
  falaConvence: false,
  radarVagas: false,
};

const initialAchievements: Achievement[] = [
  { id: '1', title: 'Primeiro Passo', description: 'Completou o perfil', icon: '🎯', unlocked: false },
  { id: '2', title: 'Autoconhecimento', description: 'Descobriu seu potencial', icon: '✨', unlocked: false },
  { id: '3', title: 'Profissional', description: 'Criou o currículo', icon: '📄', unlocked: false },
  { id: '4', title: 'Comunicador', description: 'Treinou entrevista', icon: '🎤', unlocked: false },
  { id: '5', title: 'Explorador', description: 'Consultou vagas', icon: '🔍', unlocked: false },
  { id: '6', title: 'Planejador', description: 'Usou o simulador', icon: '💰', unlocked: false },
  { id: '7', title: 'Inspirado', description: 'Leu histórias reais', icon: '⭐', unlocked: false },
  { id: '8', title: 'Decola Jovem', description: 'Completou tudo!', icon: '🚀', unlocked: false },
];

const Index = () => {
  const { toast } = useToast();
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useLocalStorage('decola-onboarding', false);
  const [userProfile, setUserProfile] = useLocalStorage<UserProfile | null>('decola-profile', null);
  const [trilhaProgress, setTrilhaProgress] = useLocalStorage<TrilhaProgress>('decola-progress', initialProgress);
  const [achievements, setAchievements] = useLocalStorage<Achievement[]>('decola-achievements', initialAchievements);
  const [currentView, setCurrentView] = useState<AppView>('onboarding');
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  useEffect(() => {
    if (hasCompletedOnboarding && userProfile) {
      setCurrentView('dashboard');
    } else if (hasCompletedOnboarding) {
      setCurrentView('profile-form');
    }
  }, [hasCompletedOnboarding, userProfile]);

  const handleOnboardingComplete = () => {
    setHasCompletedOnboarding(true);
    setCurrentView('profile-form');
  };

  const handleProfileComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    
    // Unlock first achievement
    const updatedAchievements = achievements.map(a => 
      a.id === '1' ? { ...a, unlocked: true, unlockedAt: new Date().toISOString() } : a
    );
    setAchievements(updatedAchievements);
    
    setCurrentView('dashboard');
  };

  const handleNavigate = (view: string) => {
    setCurrentView(view as AppView);
    setSelectedModule(null);
  };

  const unlockAchievement = (achievementId: string) => {
    const updatedAchievements = achievements.map(a =>
      a.id === achievementId && !a.unlocked
        ? { ...a, unlocked: true, unlockedAt: new Date().toISOString() }
        : a
    );
    setAchievements(updatedAchievements);

    const achievement = updatedAchievements.find(a => a.id === achievementId);
    if (achievement && achievement.unlockedAt === new Date().toISOString()) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
      });

      toast({
        title: `🎉 Conquista Desbloqueada!`,
        description: `${achievement.icon} ${achievement.title}: ${achievement.description}`,
      });
    }
  };

  const handleModuleComplete = (moduleKey: keyof TrilhaProgress, achievementId: string) => {
    setTrilhaProgress({ ...trilhaProgress, [moduleKey]: true });
    unlockAchievement(achievementId);
    setSelectedModule(null);
    setCurrentView('trilha');

    // Check if all modules are completed
    const allCompleted = Object.values({ ...trilhaProgress, [moduleKey]: true }).every(v => v);
    if (allCompleted) {
      unlockAchievement('8'); // Final achievement
    }
  };

  if (!hasCompletedOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  if (!userProfile) {
    return <ProfileForm onComplete={handleProfileComplete} />;
  }

  return (
    <>
      <Navigation currentView={currentView} onNavigate={handleNavigate} />
      
      {currentView === 'dashboard' && (
        <Dashboard 
          profile={userProfile}
          progress={trilhaProgress}
          achievements={achievements}
          onNavigate={handleNavigate}
        />
      )}

      {currentView === 'trilha' && !selectedModule && (
        <TrilhaSelector
          progress={trilhaProgress}
          onSelectModule={setSelectedModule}
          onBack={() => handleNavigate('dashboard')}
        />
      )}

      {currentView === 'trilha' && selectedModule === 'descobrirPotencial' && (
        <DescubraPotencial
          onComplete={() => handleModuleComplete('descobrirPotencial', '2')}
          onBack={() => setSelectedModule(null)}
        />
      )}

      {currentView === 'trilha' && selectedModule === 'curriculoCampeao' && userProfile && (
        <CurriculoCampeao
          profile={userProfile}
          onComplete={() => handleModuleComplete('curriculoCampeao', '3')}
          onBack={() => setSelectedModule(null)}
        />
      )}

      {currentView === 'trilha' && selectedModule === 'falaConvence' && (
        <FalaConvence
          onComplete={() => handleModuleComplete('falaConvence', '4')}
          onBack={() => setSelectedModule(null)}
        />
      )}

      {currentView === 'trilha' && selectedModule === 'radarVagas' && (
        <RadarVagas
          onComplete={() => handleModuleComplete('radarVagas', '5')}
          onBack={() => setSelectedModule(null)}
        />
      )}

      {currentView === 'simulator' && (
        <Simulator onBack={() => handleNavigate('dashboard')} />
      )}

      {currentView === 'stories' && (
        <Stories onBack={() => handleNavigate('dashboard')} />
      )}

      {currentView === 'glossary' && (
        <Glossary onBack={() => handleNavigate('dashboard')} />
      )}

      {currentView === 'rights' && (
        <Rights onBack={() => handleNavigate('dashboard')} />
      )}
    </>
  );
};

export default Index;
