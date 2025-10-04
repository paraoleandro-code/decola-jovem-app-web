import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, FileText, Mic, Search, CheckCircle } from 'lucide-react';
import { TrilhaProgress } from '@/types';

interface TrilhaSelectorProps {
  progress: TrilhaProgress;
  onSelectModule: (module: string) => void;
  onBack: () => void;
}

const modules = [
  {
    id: 'descobrirPotencial',
    title: 'Descubra seu Potencial',
    description: 'Quiz interativo para identificar suas soft skills',
    icon: Sparkles,
    color: 'text-purple-500',
    bgColor: 'bg-purple-500/10',
  },
  {
    id: 'curriculoCampeao',
    title: 'Currículo Campeão',
    description: 'Crie um CV profissional em PDF',
    icon: FileText,
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
  },
  {
    id: 'falaConvence',
    title: 'Fala que Convence',
    description: 'Simulador de entrevistas com feedback',
    icon: Mic,
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
  },
  {
    id: 'radarVagas',
    title: 'Radar de Vagas',
    description: 'Explore plataformas de emprego',
    icon: Search,
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/10',
  },
];

export function TrilhaSelector({ progress, onSelectModule, onBack }: TrilhaSelectorProps) {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-3">Trilha da Decolagem 🚀</h1>
        <p className="text-muted-foreground">
          Complete os módulos e desbloqueie seu potencial profissional
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {modules.map((module) => {
          const Icon = module.icon;
          const isCompleted = progress[module.id as keyof TrilhaProgress];

          return (
            <Card
              key={module.id}
              className={`relative overflow-hidden transition-all hover:shadow-lg ${
                isCompleted ? 'border-green-500' : ''
              }`}
            >
              {isCompleted && (
                <div className="absolute top-4 right-4">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
              )}
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg ${module.bgColor} flex items-center justify-center mb-3`}>
                  <Icon className={`w-6 h-6 ${module.color}`} />
                </div>
                <CardTitle className="flex items-center gap-2">
                  {module.title}
                  {isCompleted && <Badge variant="secondary">Completo</Badge>}
                </CardTitle>
                <CardDescription>{module.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={() => onSelectModule(module.id)}
                  className="w-full"
                  variant={isCompleted ? 'outline' : 'default'}
                >
                  {isCompleted ? 'Refazer' : 'Começar'}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="text-center">
        <Button onClick={onBack} variant="outline">
          Voltar ao Dashboard
        </Button>
      </div>
    </div>
  );
}
