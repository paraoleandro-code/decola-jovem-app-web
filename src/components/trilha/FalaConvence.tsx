import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Mic, Play, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface FalaConvenceProps {
  onComplete: () => void;
  onBack: () => void;
}

const interviewQuestions = [
  {
    id: 1,
    question: 'Fale sobre você e por que quer trabalhar aqui.',
    tips: [
      'Seja breve e objetivo (1-2 minutos)',
      'Conecte suas experiências com a vaga',
      'Mostre entusiasmo',
    ],
    goodKeywords: ['experiência', 'aprender', 'contribuir', 'oportunidade'],
  },
  {
    id: 2,
    question: 'Quais são seus pontos fortes e fracos?',
    tips: [
      'Para forças: use exemplos concretos',
      'Para fraquezas: mencione como está trabalhando nelas',
      'Seja honesto mas estratégico',
    ],
    goodKeywords: ['desenvolver', 'melhorar', 'habilidade', 'dedicação'],
  },
  {
    id: 3,
    question: 'Conte sobre uma situação difícil que você superou.',
    tips: [
      'Use o método STAR: Situação, Tarefa, Ação, Resultado',
      'Mostre aprendizado',
      'Seja específico',
    ],
    goodKeywords: ['desafio', 'solução', 'aprendi', 'resultado'],
  },
];

const motivationalVideos = [
  {
    title: 'Como se preparar para entrevistas',
    embed: 'https://www.youtube.com/embed/naIkpQ_cIt0',
  },
  {
    title: 'Linguagem corporal em entrevistas',
    embed: 'https://www.youtube.com/embed/PCQv9GtVOo8',
  },
];

export function FalaConvence({ onComplete, onBack }: FalaConvenceProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<{ type: string; message: string } | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const analyzAnswer = () => {
    const question = interviewQuestions[currentQuestion];
    const lowerAnswer = answer.toLowerCase();
    
    let points = 0;
    const foundKeywords = question.goodKeywords.filter((kw) => lowerAnswer.includes(kw));
    
    const wordCount = answer.split(/\s+/).length;
    
    if (wordCount < 20) {
      setFeedback({
        type: 'warning',
        message: 'Sua resposta está muito curta. Tente desenvolver mais suas ideias! (min 20 palavras)',
      });
      return;
    }
    
    if (wordCount > 200) {
      setFeedback({
        type: 'warning',
        message: 'Cuidado! Resposta muito longa. Seja mais objetivo. (max 200 palavras)',
      });
      points += 30;
    } else if (wordCount >= 50 && wordCount <= 150) {
      points += 40;
    } else {
      points += 30;
    }
    
    points += foundKeywords.length * 15;
    
    if (foundKeywords.length >= 2) {
      setFeedback({
        type: 'success',
        message: `Ótima resposta! Você usou palavras-chave importantes: ${foundKeywords.join(', ')}. Continue assim! 🎯`,
      });
      points = Math.min(points, 100);
    } else if (foundKeywords.length === 1) {
      setFeedback({
        type: 'info',
        message: `Boa resposta! Tente incluir mais palavras como: ${question.goodKeywords.slice(0, 3).join(', ')}.`,
      });
    } else {
      setFeedback({
        type: 'warning',
        message: `Você pode melhorar! Tente usar palavras como: ${question.goodKeywords.slice(0, 3).join(', ')}.`,
      });
    }
    
    setScore((prev) => prev + points);
  };

  const handleNext = () => {
    if (currentQuestion < interviewQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setAnswer('');
      setFeedback(null);
    } else {
      setCompleted(true);
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
      });
    }
  };

  if (completed) {
    const finalScore = Math.round(score / interviewQuestions.length);
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-3xl">Parabéns! 🎉</CardTitle>
            <CardDescription>Você completou o simulador de entrevista</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className="text-6xl font-bold text-primary mb-2">{finalScore}</div>
              <p className="text-muted-foreground">Pontos de 100</p>
            </div>

            <div className="bg-accent/50 p-6 rounded-lg space-y-3">
              <h3 className="font-bold text-lg">Feedback Final</h3>
              {finalScore >= 80 && (
                <p>
                  🌟 Excelente! Você está muito preparado para entrevistas. Continue praticando
                  e acredite no seu potencial!
                </p>
              )}
              {finalScore >= 50 && finalScore < 80 && (
                <p>
                  👍 Bom trabalho! Você tem uma base sólida. Pratique mais suas respostas e
                  estude as dicas para melhorar ainda mais.
                </p>
              )}
              {finalScore < 50 && (
                <p>
                  💪 Continue praticando! Reveja as dicas, estude as palavras-chave e tente
                  novamente. Cada treino te deixa mais perto do sucesso!
                </p>
              )}
            </div>

            <div>
              <h3 className="font-bold mb-3">Vídeos Motivacionais</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {motivationalVideos.map((video) => (
                  <div key={video.title} className="space-y-2">
                    <p className="text-sm font-medium">{video.title}</p>
                    <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                      <iframe
                        width="100%"
                        height="100%"
                        src={video.embed}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={onBack} className="flex-1">
                Voltar
              </Button>
              <Button onClick={onComplete} className="flex-1">
                Concluir Módulo 🚀
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const question = interviewQuestions[currentQuestion];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2">
              <Mic className="w-6 h-6" />
              Fala que Convence
            </CardTitle>
            <Badge variant="secondary">
              {currentQuestion + 1} de {interviewQuestions.length}
            </Badge>
          </div>
          <CardDescription>Pratique suas respostas e receba feedback instantâneo</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-primary/10 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-2">Pergunta da Entrevista:</h3>
            <p className="text-lg">{question.question}</p>
          </div>

          <div>
            <h4 className="font-semibold mb-2">💡 Dicas:</h4>
            <ul className="space-y-1">
              {question.tips.map((tip, idx) => (
                <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="text-primary">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <label className="font-medium mb-2 block">Sua Resposta:</label>
            <Textarea
              placeholder="Digite sua resposta aqui... (mínimo 20 palavras)"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              rows={6}
              className="resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1">
              {answer.split(/\s+/).filter(Boolean).length} palavras
            </p>
          </div>

          {feedback && (
            <div
              className={`p-4 rounded-lg flex items-start gap-3 ${
                feedback.type === 'success'
                  ? 'bg-green-500/10 text-green-700 dark:text-green-400'
                  : feedback.type === 'warning'
                  ? 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400'
                  : 'bg-blue-500/10 text-blue-700 dark:text-blue-400'
              }`}
            >
              {feedback.type === 'success' && <CheckCircle2 className="w-5 h-5 flex-shrink-0" />}
              {feedback.type === 'warning' && <AlertCircle className="w-5 h-5 flex-shrink-0" />}
              {feedback.type === 'info' && <CheckCircle2 className="w-5 h-5 flex-shrink-0" />}
              <p className="text-sm">{feedback.message}</p>
            </div>
          )}

          <div className="flex gap-3">
            <Button variant="outline" onClick={onBack} disabled={currentQuestion > 0}>
              Voltar
            </Button>
            {!feedback ? (
              <Button onClick={analyzAnswer} disabled={!answer.trim()} className="flex-1 gap-2">
                <Play className="w-4 h-4" />
                Analisar Resposta
              </Button>
            ) : (
              <Button onClick={handleNext} className="flex-1">
                {currentQuestion === interviewQuestions.length - 1 ? 'Finalizar' : 'Próxima'}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
