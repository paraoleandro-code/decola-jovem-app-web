import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Rocket, TrendingUp, Users, Sparkles } from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

const slides = [
  {
    icon: TrendingUp,
    title: 'O desafio é real',
    description: 'O desemprego juvenil no Brasil é mais que o dobro da média nacional. Mas você não está sozinho nessa jornada.',
    stat: '44% dos jovens ocupados estão na informalidade',
    color: 'text-secondary',
  },
  {
    icon: Users,
    title: 'Você tem potencial',
    description: 'Milhares de empresas buscam jovens talentosos. O que falta? Preparo e orientação para conquistar essas oportunidades.',
    stat: '87% dos usuários se sentem mais preparados',
    color: 'text-accent',
  },
  {
    icon: Sparkles,
    title: 'Seu futuro começa agora',
    description: 'Com o Decola Jovem, você vai desenvolver soft skills, criar seu currículo campeão e descobrir as melhores oportunidades.',
    stat: '+2.400 jovens decolaram esta semana',
    color: 'text-primary',
  },
];

export function Onboarding({ onComplete }: OnboardingProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-6 animate-fade-in">
      <div className="w-full max-w-md space-y-8 text-center">
        <div className={`inline-flex p-6 rounded-full bg-background shadow-lg ${slide.color} animate-pulse-glow`}>
          <Icon className="w-16 h-16" />
        </div>

        <div className="space-y-4 animate-slide-up">
          <h1 className="text-4xl font-bold text-foreground">{slide.title}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {slide.description}
          </p>
          <div className="p-4 bg-background/80 backdrop-blur rounded-lg border border-border">
            <p className="text-sm font-semibold text-primary">{slide.stat}</p>
          </div>
        </div>

        <div className="flex gap-2 justify-center">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide 
                  ? 'w-8 bg-primary' 
                  : 'w-2 bg-muted'
              }`}
            />
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <Button 
            size="lg" 
            className="w-full text-lg font-semibold"
            onClick={handleNext}
          >
            {currentSlide === slides.length - 1 ? (
              <>
                <Rocket className="mr-2 h-5 w-5" />
                Quero Decolar!
              </>
            ) : (
              'Continuar'
            )}
          </Button>
          
          {currentSlide < slides.length - 1 && (
            <Button 
              variant="ghost" 
              size="lg"
              onClick={handleSkip}
            >
              Pular introdução
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
