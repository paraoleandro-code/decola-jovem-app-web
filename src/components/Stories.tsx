import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, MapPin, Briefcase } from 'lucide-react';

interface StoriesProps {
  onBack: () => void;
}

const inspiringStories = [
  {
    id: 1,
    name: 'Ana Carolina',
    age: 19,
    city: 'São Paulo, SP',
    from: 'Atendente de Fast Food',
    to: 'Assistente Administrativa',
    story:
      'Comecei como atendente em uma rede de fast food. Usei o Decola Jovem para melhorar meu currículo e treinar para entrevistas. Depois de 3 meses me candidatando, consegui uma vaga administrativa numa empresa de tecnologia. Hoje ganho 40% a mais!',
    lesson: 'Persistência e preparo fazem a diferença',
    icon: '💼',
  },
  {
    id: 2,
    name: 'Lucas Mendes',
    age: 17,
    city: 'Recife, PE',
    from: 'Desempregado',
    to: 'Jovem Aprendiz',
    story:
      'Nunca havia trabalhado e não sabia por onde começar. O quiz de soft skills me mostrou que tenho perfil para vendas. Fiz meu primeiro currículo aqui e em 2 semanas fui chamado para um programa de jovem aprendiz em uma loja de departamentos.',
    lesson: 'Autoconhecimento abre portas',
    icon: '🎯',
  },
  {
    id: 3,
    name: 'Beatriz Santos',
    age: 21,
    city: 'Porto Alegre, RS',
    from: 'Estagiária',
    to: 'Analista Júnior',
    story:
      'Era estagiária há 1 ano e queria ser efetivada. Treinei minhas respostas no simulador de entrevistas e quando surgiu a vaga interna, arrasou na seleção. Hoje sou analista júnior e já estou planejando minha próxima meta!',
    lesson: 'Prepare-se para as oportunidades',
    icon: '🚀',
  },
  {
    id: 4,
    name: 'Rafael Oliveira',
    age: 18,
    city: 'Belo Horizonte, MG',
    from: 'Entregador Autônomo',
    to: 'Operador de Logística',
    story:
      'Trabalhava como entregador de aplicativo mas queria algo com carteira assinada. Descobri no Radar de Vagas uma oportunidade em logística que combinava com minha experiência. Hoje tenho estabilidade e benefícios!',
    lesson: 'Suas experiências contam, mesmo informais',
    icon: '📦',
  },
  {
    id: 5,
    name: 'Juliana Costa',
    age: 20,
    city: 'Brasília, DF',
    from: 'Sem experiência',
    to: 'Social Media Trainee',
    story:
      'Sempre fui criativa nas redes sociais mas achava que não era "profissão". O teste de soft skills destacou minha criatividade. Montei um portfólio simples e consegui uma vaga trainee. Hoje gerencio perfis de pequenas empresas!',
    lesson: 'Transforme hobbies em carreira',
    icon: '📱',
  },
  {
    id: 6,
    name: 'Gabriel Ferreira',
    age: 22,
    city: 'Fortaleza, CE',
    from: 'Vendedor de Loja',
    to: 'Supervisor de Vendas',
    story:
      'Comecei como vendedor e queria crescer. Usei o simulador de salário para negociar melhor e o treino de entrevistas me deu confiança. Em 8 meses fui promovido a supervisor. A chave foi mostrar resultados e me comunicar bem!',
    lesson: 'Comunicação e planejamento geram crescimento',
    icon: '📈',
  },
];

export function Stories({ onBack }: StoriesProps) {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-3 flex items-center justify-center gap-3">
          <Sparkles className="w-8 h-8 text-primary" />
          Histórias Inspiradoras
        </h1>
        <p className="text-muted-foreground">
          Jovens reais que decolaram e transformaram suas carreiras
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {inspiringStories.map((story) => (
          <Card key={story.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">{story.icon}</span>
                    {story.name}, {story.age} anos
                  </CardTitle>
                  <CardDescription className="flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3" />
                    {story.city}
                  </CardDescription>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Badge variant="secondary">{story.from}</Badge>
                <span>→</span>
                <Badge variant="default">{story.to}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-relaxed">{story.story}</p>
              <div className="bg-primary/10 p-3 rounded-lg">
                <p className="text-sm font-semibold text-primary flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  {story.lesson}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-to-br from-primary/20 to-orange-500/20 border-primary">
        <CardContent className="p-6 text-center">
          <h3 className="text-2xl font-bold mb-2">Sua história pode ser a próxima! 🚀</h3>
          <p className="text-muted-foreground mb-4">
            Cada jornada começa com o primeiro passo. Continue sua trilha e decolе!
          </p>
          <Button onClick={onBack} size="lg">
            Voltar ao Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
