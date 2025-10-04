import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, ExternalLink, MapPin, Briefcase } from 'lucide-react';
import confetti from 'canvas-confetti';

interface RadarVagasProps {
  onComplete: () => void;
  onBack: () => void;
}

const jobPlatforms = [
  {
    name: 'SINE',
    url: 'https://www.gov.br/trabalho-e-emprego/pt-br/servicos/trabalhador/sine',
    description: 'Sistema Nacional de Emprego - Vagas públicas e gratuitas',
    type: 'Público',
    regions: 'Nacional',
  },
  {
    name: 'CIEE',
    url: 'https://www.ciee.org.br/portal/estudantes/vagas/index.asp',
    description: 'Centro de Integração Empresa-Escola - Estágios e Aprendiz',
    type: 'Estágio/Aprendiz',
    regions: 'Nacional',
  },
  {
    name: 'Jovem Aprendiz',
    url: 'https://www.jovemaprendiz.com.br/',
    description: 'Programa Jovem Aprendiz - Primeiro emprego',
    type: 'Aprendiz',
    regions: 'Nacional',
  },
  {
    name: 'Emprega Brasil',
    url: 'https://empregabrasil.mte.gov.br/trabalhador/',
    description: 'Portal do Ministério do Trabalho',
    type: 'Público',
    regions: 'Nacional',
  },
  {
    name: 'Indeed',
    url: 'https://br.indeed.com/',
    description: 'Agregador de vagas de emprego',
    type: 'Geral',
    regions: 'Nacional',
  },
  {
    name: 'Catho',
    url: 'https://www.catho.com.br/',
    description: 'Portal de empregos tradicional',
    type: 'Geral',
    regions: 'Nacional',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/jobs/',
    description: 'Rede profissional com vagas',
    type: 'Geral',
    regions: 'Nacional',
  },
  {
    name: 'Vagas.com',
    url: 'https://www.vagas.com.br/',
    description: 'Portal de empregos e estágios',
    type: 'Geral',
    regions: 'Nacional',
  },
];

const states = [
  'Todos',
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA',
  'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN',
  'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
];

export function RadarVagas({ onComplete, onBack }: RadarVagasProps) {
  const [selectedRegion, setSelectedRegion] = useState('Todos');
  const [filterType, setFilterType] = useState('Todos');

  const filteredPlatforms = jobPlatforms.filter((platform) => {
    if (filterType !== 'Todos' && platform.type !== filterType) return false;
    return true;
  });

  const handleVisitPlatform = (url: string) => {
    window.open(url, '_blank');
  };

  const handleComplete = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
    onComplete();
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="w-6 h-6" />
            Radar de Vagas
          </CardTitle>
          <CardDescription>
            Explore plataformas confiáveis para encontrar sua oportunidade
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Filtros */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Filtrar por Região</label>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione uma região" />
                </SelectTrigger>
                <SelectContent>
                  {states.map((state) => (
                    <SelectItem key={state} value={state}>
                      {state === 'Todos' ? 'Todas as regiões' : state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Tipo de Vaga</label>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione um tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Todos">Todos os tipos</SelectItem>
                  <SelectItem value="Aprendiz">Jovem Aprendiz</SelectItem>
                  <SelectItem value="Estágio/Aprendiz">Estágio</SelectItem>
                  <SelectItem value="Público">Programas Públicos</SelectItem>
                  <SelectItem value="Geral">Vagas Gerais</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Stats simuladas */}
          <div className="grid sm:grid-cols-3 gap-4">
            <Card className="bg-primary/5">
              <CardContent className="p-4 text-center">
                <div className="text-3xl font-bold text-primary">1.247</div>
                <p className="text-sm text-muted-foreground">Vagas esta semana</p>
              </CardContent>
            </Card>
            <Card className="bg-green-500/5">
              <CardContent className="p-4 text-center">
                <div className="text-3xl font-bold text-green-600">89%</div>
                <p className="text-sm text-muted-foreground">Taxa de empregabilidade</p>
              </CardContent>
            </Card>
            <Card className="bg-orange-500/5">
              <CardContent className="p-4 text-center">
                <div className="text-3xl font-bold text-orange-600">523</div>
                <p className="text-sm text-muted-foreground">Jovens contratados</p>
              </CardContent>
            </Card>
          </div>

          {/* Lista de plataformas */}
          <div>
            <h3 className="font-bold text-lg mb-4">Plataformas Recomendadas</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {filteredPlatforms.map((platform) => (
                <Card key={platform.name} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-bold text-lg">{platform.name}</h4>
                        <Badge variant="secondary" className="mt-1">
                          {platform.type}
                        </Badge>
                      </div>
                      <Briefcase className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground">{platform.description}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      {platform.regions}
                    </div>
                    <Button
                      onClick={() => handleVisitPlatform(platform.url)}
                      className="w-full gap-2"
                      variant="outline"
                    >
                      Acessar Plataforma
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Dicas */}
          <div className="bg-accent/50 p-4 rounded-lg space-y-2">
            <h4 className="font-bold">💡 Dicas para Buscar Vagas:</h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Cadastre-se em múltiplas plataformas para aumentar suas chances</li>
              <li>• Configure alertas de vagas nas plataformas</li>
              <li>• Atualize seu currículo com frequência</li>
              <li>• Personalize cada candidatura para a vaga específica</li>
              <li>• Não desanime! A persistência é fundamental</li>
            </ul>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={onBack} className="flex-1">
              Voltar
            </Button>
            <Button onClick={handleComplete} className="flex-1">
              Concluir Módulo 🚀
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
