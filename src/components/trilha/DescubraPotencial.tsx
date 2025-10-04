import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';

interface DescubraPotencialProps {
  onComplete: () => void;
  onBack: () => void;
}

const questions = [
  {
    id: 1,
    question: 'Como você reage quando enfrenta um problema difícil?',
    options: [
      { value: 'A', text: 'Busco soluções criativas e alternativas', skill: 'criatividade' },
      { value: 'B', text: 'Analiso dados e fatos antes de agir', skill: 'analítico' },
      { value: 'C', text: 'Converso com outras pessoas para ter ideias', skill: 'comunicação' },
      { value: 'D', text: 'Mantenho a calma e sigo tentando', skill: 'resiliência' },
    ],
  },
  {
    id: 2,
    question: 'Em um trabalho em grupo, você prefere:',
    options: [
      { value: 'A', text: 'Liderar e organizar as tarefas', skill: 'liderança' },
      { value: 'B', text: 'Executar as tarefas com qualidade', skill: 'organização' },
      { value: 'C', text: 'Ajudar a resolver conflitos', skill: 'empatia' },
      { value: 'D', text: 'Propor ideias inovadoras', skill: 'criatividade' },
    ],
  },
  {
    id: 3,
    question: 'O que te motiva mais no trabalho?',
    options: [
      { value: 'A', text: 'Aprender coisas novas constantemente', skill: 'aprendizagem' },
      { value: 'B', text: 'Ajudar outras pessoas', skill: 'empatia' },
      { value: 'C', text: 'Alcançar metas e resultados', skill: 'foco' },
      { value: 'D', text: 'Trabalhar com autonomia', skill: 'autonomia' },
    ],
  },
  {
    id: 4,
    question: 'Como você lida com prazos apertados?',
    options: [
      { value: 'A', text: 'Priorizo tarefas e foco no essencial', skill: 'organização' },
      { value: 'B', text: 'Peço ajuda quando necessário', skill: 'trabalho em equipe' },
      { value: 'C', text: 'Mantenho a calma e entrego no prazo', skill: 'resiliência' },
      { value: 'D', text: 'Encontro formas mais rápidas de fazer', skill: 'adaptabilidade' },
    ],
  },
  {
    id: 5,
    question: 'Qual situação você se sai melhor?',
    options: [
      { value: 'A', text: 'Apresentando ideias para um grupo', skill: 'comunicação' },
      { value: 'B', text: 'Resolvendo problemas técnicos', skill: 'analítico' },
      { value: 'C', text: 'Organizando eventos ou projetos', skill: 'liderança' },
      { value: 'D', text: 'Criando coisas do zero', skill: 'criatividade' },
    ],
  },
];

const skillsMap: Record<string, { name: string; occupations: string[] }> = {
  criatividade: {
    name: 'Criatividade',
    occupations: ['Designer', 'Marketing Digital', 'Produtor de Conteúdo', 'Social Media'],
  },
  comunicação: {
    name: 'Comunicação',
    occupations: ['Vendedor', 'Atendimento ao Cliente', 'Recepcionista', 'Telemarketing'],
  },
  liderança: {
    name: 'Liderança',
    occupations: ['Supervisor', 'Coordenador de Equipe', 'Gerente de Loja'],
  },
  organização: {
    name: 'Organização',
    occupations: ['Assistente Administrativo', 'Auxiliar de Escritório', 'Estoquista'],
  },
  analítico: {
    name: 'Pensamento Analítico',
    occupations: ['Analista de Dados Jr', 'Assistente Financeiro', 'Auxiliar Contábil'],
  },
  resiliência: {
    name: 'Resiliência',
    occupations: ['Operador de Telemarketing', 'Vendedor', 'Promotor de Vendas'],
  },
  empatia: {
    name: 'Empatia',
    occupations: ['Cuidador', 'Assistente Social', 'Atendimento ao Cliente', 'Educador'],
  },
  aprendizagem: {
    name: 'Vontade de Aprender',
    occupations: ['Jovem Aprendiz', 'Estagiário', 'Trainee', 'Auxiliar Geral'],
  },
  foco: {
    name: 'Foco em Resultados',
    occupations: ['Vendedor', 'Promotor', 'Assistente Comercial'],
  },
  autonomia: {
    name: 'Autonomia',
    occupations: ['Freelancer', 'Entregador', 'Autônomo', 'MEI'],
  },
  'trabalho em equipe': {
    name: 'Trabalho em Equipe',
    occupations: ['Operador de Loja', 'Auxiliar de Produção', 'Atendente'],
  },
  adaptabilidade: {
    name: 'Adaptabilidade',
    occupations: ['Assistente Geral', 'Multifuncional', 'Auxiliar Operacional'],
  },
};

export function DescubraPotencial({ onComplete, onBack }: DescubraPotencialProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [topSkills, setTopSkills] = useState<string[]>([]);

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: value });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults();
    }
  };

  const calculateResults = () => {
    const skillCount: Record<string, number> = {};
    
    questions.forEach((q) => {
      const answer = answers[q.id];
      const option = q.options.find((opt) => opt.value === answer);
      if (option) {
        skillCount[option.skill] = (skillCount[option.skill] || 0) + 1;
      }
    });

    const sorted = Object.entries(skillCount)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([skill]) => skill);

    setTopSkills(sorted);
    setShowResults(true);
    
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const handleComplete = () => {
    localStorage.setItem('decola-potencial-skills', JSON.stringify(topSkills));
    onComplete();
  };

  if (showResults) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="animate-fade-in">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Sparkles className="w-16 h-16 text-primary" />
            </div>
            <CardTitle className="text-3xl">Suas Soft Skills Campeãs! 🎯</CardTitle>
            <CardDescription>Descubra onde você brilha</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {topSkills.map((skill, index) => {
              const skillData = skillsMap[skill];
              return (
                <div key={skill} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="default" className="text-lg px-3 py-1">
                      #{index + 1}
                    </Badge>
                    <h3 className="text-xl font-bold">{skillData.name}</h3>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Ocupações recomendadas:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {skillData.occupations.map((occ) => (
                        <Badge key={occ} variant="secondary">
                          {occ}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="bg-muted p-4 rounded-lg mt-6">
              <p className="text-sm">
                💡 <strong>Dica:</strong> Use essas soft skills no seu currículo e mencione
                exemplos concretos em entrevistas!
              </p>
            </div>

            <div className="flex gap-3 pt-4">
              <Button variant="outline" onClick={onBack} className="flex-1">
                Voltar
              </Button>
              <Button onClick={handleComplete} className="flex-1">
                Continuar Trilha 🚀
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const currentAnswer = answers[currentQ.id];

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center mb-4">
            <CardTitle>Descubra seu Potencial</CardTitle>
            <span className="text-sm text-muted-foreground">
              {currentQuestion + 1} de {questions.length}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">{currentQ.question}</h3>
            <RadioGroup value={currentAnswer} onValueChange={handleAnswer}>
              <div className="space-y-3">
                {currentQ.options.map((option) => (
                  <div
                    key={option.value}
                    className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-accent cursor-pointer transition-colors"
                  >
                    <RadioGroupItem value={option.value} id={`q${currentQ.id}-${option.value}`} />
                    <Label
                      htmlFor={`q${currentQ.id}-${option.value}`}
                      className="flex-1 cursor-pointer"
                    >
                      {option.text}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={onBack} disabled={currentQuestion === 0}>
              {currentQuestion === 0 ? 'Voltar' : 'Anterior'}
            </Button>
            <Button onClick={handleNext} disabled={!currentAnswer} className="flex-1">
              {currentQuestion === questions.length - 1 ? 'Ver Resultados' : 'Próxima'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
