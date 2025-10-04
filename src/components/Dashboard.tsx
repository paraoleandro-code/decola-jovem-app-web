import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Rocket, Trophy, Target, Sparkles, 
  TrendingUp, Award, CheckCircle2 
} from 'lucide-react';
import { UserProfile, TrilhaProgress, Achievement } from '@/types';

interface DashboardProps {
  profile: UserProfile;
  progress: TrilhaProgress;
  achievements: Achievement[];
  onNavigate: (view: string) => void;
}

const motivationalQuotes = [
  "Cada pequeno passo te aproxima do seu sonho! 🚀",
  "Você já chegou mais longe do que imagina! 💪",
  "O futuro pertence aos que se preparam hoje! ⭐",
  "Sua jornada começou, e já está brilhando! ✨",
  "Persistência é o caminho do êxito! 🎯",
];

export function Dashboard({ profile, progress, achievements, onNavigate }: DashboardProps) {
  const completedSteps = Object.values(progress).filter(Boolean).length;
  const totalSteps = Object.keys(progress).length;
  const progressPercentage = (completedSteps / totalSteps) * 100;
  
  const unlockedAchievements = achievements.filter(a => a.unlocked).length;
  const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-6">
      <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold flex items-center gap-3">
            <Rocket className="h-10 w-10 text-primary" />
            Olá, {profile.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-lg text-muted-foreground">{randomQuote}</p>
        </div>

        {/* Progress Card */}
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent hover-lift">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Target className="h-6 w-6 text-primary" />
                Sua Decolagem
              </span>
              <Badge variant="secondary" className="text-lg px-3 py-1">
                {completedSteps}/{totalSteps}
              </Badge>
            </CardTitle>
            <CardDescription>
              {progressPercentage === 100 
                ? "🎉 Parabéns! Você completou toda a trilha!" 
                : `Você está ${progressPercentage.toFixed(0)}% mais perto do seu objetivo!`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={progressPercentage} className="h-3" />
          </CardContent>
        </Card>

        {/* Trilha Cards */}
        <div className="grid md:grid-cols-2 gap-4">
          <Card 
            className={`cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 ${
              progress.descobrirPotencial ? 'bg-primary/5 border-primary' : ''
            }`}
            onClick={() => onNavigate('trilha')}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-accent" />
                Descubra seu Potencial
                {progress.descobrirPotencial && (
                  <CheckCircle2 className="h-5 w-5 text-primary ml-auto" />
                )}
              </CardTitle>
              <CardDescription>
                Quiz interativo para identificar suas soft skills
              </CardDescription>
            </CardHeader>
          </Card>

          <Card 
            className={`cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 ${
              progress.curriculoCampeao ? 'bg-primary/5 border-primary' : ''
            }`}
            onClick={() => onNavigate('trilha')}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-secondary" />
                Currículo Campeão
                {progress.curriculoCampeao && (
                  <CheckCircle2 className="h-5 w-5 text-primary ml-auto" />
                )}
              </CardTitle>
              <CardDescription>
                Crie seu CV profissional em minutos
              </CardDescription>
            </CardHeader>
          </Card>

          <Card 
            className={`cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 ${
              progress.falaConvence ? 'bg-primary/5 border-primary' : ''
            }`}
            onClick={() => onNavigate('trilha')}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-accent" />
                Fala que Convence
                {progress.falaConvence && (
                  <CheckCircle2 className="h-5 w-5 text-primary ml-auto" />
                )}
              </CardTitle>
              <CardDescription>
                Simulador de entrevista com feedback
              </CardDescription>
            </CardHeader>
          </Card>

          <Card 
            className={`cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 ${
              progress.radarVagas ? 'bg-primary/5 border-primary' : ''
            }`}
            onClick={() => onNavigate('trilha')}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Radar de Vagas
                {progress.radarVagas && (
                  <CheckCircle2 className="h-5 w-5 text-primary ml-auto" />
                )}
              </CardTitle>
              <CardDescription>
                Encontre oportunidades na sua região
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-6 w-6 text-accent" />
              Conquistas ({unlockedAchievements}/{achievements.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`p-4 rounded-lg border text-center space-y-2 transition-all ${
                    achievement.unlocked
                      ? 'bg-primary/10 border-primary shadow-sm'
                      : 'bg-muted/20 border-muted opacity-50'
                  }`}
                >
                  <div className="text-3xl">{achievement.icon}</div>
                  <p className="text-sm font-semibold">{achievement.title}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4">
          <Button 
            size="lg" 
            className="w-full"
            onClick={() => onNavigate('simulator')}
          >
            💰 Simulador de Salário
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="w-full"
            onClick={() => onNavigate('stories')}
          >
            ✨ Histórias Inspiradoras
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="w-full"
            onClick={() => onNavigate('rights')}
          >
            ⚖️ Seus Direitos
          </Button>
        </div>
      </div>
    </div>
  );
}
