import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Book, Search } from 'lucide-react';

interface GlossaryProps {
  onBack: () => void;
}

const glossaryTerms = [
  { term: 'Soft Skills', definition: 'Habilidades comportamentais como comunicação, trabalho em equipe e liderança.', category: 'Habilidades' },
  { term: 'Hard Skills', definition: 'Competências técnicas específicas como informática, idiomas ou conhecimento em ferramentas.', category: 'Habilidades' },
  { term: 'CLT', definition: 'Consolidação das Leis do Trabalho - regime formal de contratação com carteira assinada.', category: 'Contratação' },
  { term: 'Jovem Aprendiz', definition: 'Programa de primeiro emprego para jovens de 14 a 24 anos com formação técnico-profissional.', category: 'Programas' },
  { term: 'Estágio', definition: 'Atividade educacional supervisionada para estudantes, com carga horária reduzida.', category: 'Programas' },
  { term: 'Trainee', definition: 'Programa de capacitação para recém-formados com potencial de liderança.', category: 'Programas' },
  { term: 'Networking', definition: 'Rede de contatos profissionais que pode gerar oportunidades de trabalho.', category: 'Carreira' },
  { term: 'Currículo', definition: 'Documento que resume sua formação, experiências e habilidades profissionais.', category: 'Documentos' },
  { term: 'Carta de Apresentação', definition: 'Documento complementar ao currículo que destaca motivações e diferenciais.', category: 'Documentos' },
  { term: 'Entrevista', definition: 'Conversa entre candidato e recrutador para avaliar adequação à vaga.', category: 'Seleção' },
  { term: 'Feedback', definition: 'Retorno sobre desempenho ou comportamento, usado para desenvolvimento.', category: 'Desenvolvimento' },
  { term: 'Salário Bruto', definition: 'Valor total antes de descontos de impostos e contribuições.', category: 'Remuneração' },
  { term: 'Salário Líquido', definition: 'Valor que você recebe após descontos legais (INSS, IRRF, etc).', category: 'Remuneração' },
  { term: 'INSS', definition: 'Instituto Nacional do Seguro Social - desconto que garante aposentadoria e benefícios.', category: 'Benefícios' },
  { term: 'FGTS', definition: 'Fundo de Garantia por Tempo de Serviço - reserva financeira mensal depositada pelo empregador.', category: 'Benefícios' },
  { term: 'Vale-Transporte', definition: 'Benefício para custear deslocamento casa-trabalho.', category: 'Benefícios' },
  { term: 'Vale-Refeição', definition: 'Benefício para alimentação durante o expediente.', category: 'Benefícios' },
  { term: 'Plano de Carreira', definition: 'Planejamento de crescimento profissional com metas e etapas definidas.', category: 'Carreira' },
  { term: 'Recrutamento', definition: 'Processo de busca e seleção de candidatos para uma vaga.', category: 'Seleção' },
  { term: 'Onboarding', definition: 'Processo de integração e adaptação de um novo colaborador na empresa.', category: 'Desenvolvimento' },
];

export function Glossary({ onBack }: GlossaryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  const categories = ['Todos', ...Array.from(new Set(glossaryTerms.map((t) => t.category)))];

  const filteredTerms = glossaryTerms.filter((term) => {
    const matchesSearch = term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      term.definition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || term.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Book className="w-6 h-6" />
            Glossário Profissional
          </CardTitle>
          <CardDescription>
            Termos essenciais do mercado de trabalho que todo jovem deve conhecer
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Busca */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar termo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          {/* Filtro de categorias */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Badge
                key={cat}
                variant={selectedCategory === cat ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </Badge>
            ))}
          </div>

          {/* Lista de termos */}
          <div className="space-y-4">
            {filteredTerms.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                Nenhum termo encontrado. Tente outra busca.
              </p>
            ) : (
              filteredTerms.map((item) => (
                <Card key={item.term}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-1">{item.term}</h3>
                        <p className="text-sm text-muted-foreground">{item.definition}</p>
                      </div>
                      <Badge variant="secondary" className="shrink-0">
                        {item.category}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Info adicional */}
          <div className="bg-accent/50 p-4 rounded-lg">
            <p className="text-sm">
              💡 <strong>Dica:</strong> Domine esses termos para se comunicar profissionalmente
              em entrevistas e no ambiente de trabalho!
            </p>
          </div>

          <Button onClick={onBack} variant="outline" className="w-full">
            Voltar ao Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
