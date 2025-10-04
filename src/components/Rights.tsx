import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, ShieldCheck, Clock, DollarSign, Heart, Briefcase } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

interface RightsProps {
  onBack: () => void;
}

const rights = [
  {
    icon: FileText,
    title: 'Carteira Assinada (CLT)',
    description: 'Principais direitos garantidos pela Consolidação das Leis do Trabalho',
    items: [
      'Registro na CTPS com função e salário',
      'Salário mínimo ou piso da categoria',
      'Jornada máxima de 44h semanais (220h/mês)',
      'Horas extras pagas com adicional de 50%',
      'Descanso semanal remunerado (geralmente domingo)',
      'Férias de 30 dias após 1 ano trabalhado + 1/3 adicional',
      '13º salário pago em duas parcelas (até nov e dez)',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'FGTS e Benefícios',
    description: 'Fundo de Garantia e outros direitos essenciais',
    items: [
      'Depósito mensal de 8% do salário no FGTS',
      'Vale-transporte (desconto máximo de 6% do salário)',
      'Vale-refeição ou alimentação (quando fornecido)',
      'Seguro contra acidentes de trabalho',
      'Aviso prévio de 30 dias ao ser demitido',
      'Multa de 40% do FGTS em demissão sem justa causa',
    ],
  },
  {
    icon: Briefcase,
    title: 'Jovem Aprendiz',
    description: 'Direitos específicos do programa de aprendizagem',
    items: [
      'Contrato especial de até 2 anos (14-24 anos)',
      'Jornada máxima de 6h/dia (30h semanais)',
      'Salário-hora não inferior ao mínimo nacional',
      'Todos os direitos trabalhistas (férias, 13º, FGTS)',
      'Curso de formação técnico-profissional obrigatório',
      'Matrícula e frequência escolar obrigatórias',
      'Férias preferencialmente no período escolar',
      'Depósito de 2% do FGTS (ao invés de 8%)',
    ],
  },
  {
    icon: Clock,
    title: 'Estágio',
    description: 'Regras e direitos para estagiários',
    items: [
      'Não cria vínculo empregatício (Lei 11.788/2008)',
      'Carga horária: 4h/dia ou 6h/dia (máximo 30h semanais)',
      'Bolsa-auxílio (valor combinado, não tem piso)',
      'Recesso de 30 dias a cada 12 meses (remunerado)',
      'Auxílio-transporte obrigatório',
      'Duração máxima de 2 anos na mesma empresa',
      'Seguro contra acidentes pessoais',
      'Não tem direito a FGTS, férias ou 13º salário',
    ],
  },
  {
    icon: Heart,
    title: 'Licenças e Afastamentos',
    description: 'Situações que garantem afastamento remunerado',
    items: [
      'Licença-maternidade: 120 dias (pode chegar a 180)',
      'Licença-paternidade: 5 dias (pode chegar a 20)',
      'Faltas justificadas: casamento (3 dias), falecimento (2 dias)',
      'Ausência para doação de sangue (1 dia/ano)',
      'Ausência para alistamento eleitoral',
      'Comparecimento em juízo',
    ],
  },
  {
    icon: DollarSign,
    title: 'Rescisão e Demissão',
    description: 'O que você tem direito ao sair do emprego',
    items: [
      'Demissão sem justa causa: saldo salário + férias + 13º + aviso prévio + multa 40% FGTS + seguro-desemprego (após 12 meses)',
      'Pedido de demissão: saldo salário + férias vencidas + 13º proporcional',
      'Acordo entre partes: 50% aviso + 20% FGTS + acesso a 80% do FGTS',
      'Demissão por justa causa: apenas saldo de salário e férias vencidas',
    ],
  },
];

export function Rights({ onBack }: RightsProps) {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-3">Direitos do Jovem Trabalhador</h1>
        <p className="text-muted-foreground">
          Conheça seus direitos garantidos por lei no mercado de trabalho brasileiro
        </p>
      </div>

      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="bg-primary/10 p-4 rounded-lg mb-4">
            <p className="text-sm">
              ⚖️ <strong>Importante:</strong> Todos os trabalhadores no Brasil têm direitos
              garantidos pela CLT e pela Constituição Federal. Conheça-os para se proteger e
              exigir o que é seu por lei!
            </p>
          </div>
        </CardContent>
      </Card>

      <Accordion type="single" collapsible className="space-y-4">
        {rights.map((section, idx) => {
          const Icon = section.icon;
          return (
            <AccordionItem key={idx} value={`item-${idx}`} className="border rounded-lg px-4">
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center gap-3 text-left">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold">{section.title}</h3>
                    <p className="text-sm text-muted-foreground">{section.description}</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-2 mt-4 ml-13">
                  {section.items.map((item, i) => (
                    <li key={i} className="text-sm flex items-start gap-2">
                      <span className="text-primary shrink-0">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>

      <Card className="mt-6 bg-accent/50">
        <CardContent className="p-6">
          <h3 className="font-bold mb-3">📞 Em caso de dúvidas ou problemas:</h3>
          <ul className="space-y-2 text-sm">
            <li>• <strong>Ministério do Trabalho:</strong> disque 158</li>
            <li>• <strong>Sindicato da sua categoria:</strong> busque orientação gratuita</li>
            <li>• <strong>Justiça do Trabalho:</strong> ações até 2 anos após o fim do contrato</li>
            <li>• <strong>Defensoria Pública:</strong> atendimento gratuito para quem não pode pagar advogado</li>
          </ul>
        </CardContent>
      </Card>

      <div className="mt-6 text-center">
        <Button onClick={onBack} size="lg">
          Voltar ao Dashboard
        </Button>
      </div>
    </div>
  );
}
