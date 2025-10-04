import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { DollarSign, TrendingUp } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface SimulatorProps {
  onBack: () => void;
}

const occupations = [
  { value: 'jovem-aprendiz', label: 'Jovem Aprendiz', min: 1200, max: 1800 },
  { value: 'estagiario', label: 'Estagiário', min: 800, max: 1500 },
  { value: 'atendente', label: 'Atendente', min: 1400, max: 2000 },
  { value: 'vendedor', label: 'Vendedor', min: 1500, max: 2500 },
  { value: 'auxiliar-adm', label: 'Auxiliar Administrativo', min: 1600, max: 2200 },
  { value: 'recepcionista', label: 'Recepcionista', min: 1500, max: 2000 },
  { value: 'operador-caixa', label: 'Operador de Caixa', min: 1500, max: 2000 },
  { value: 'estoquista', label: 'Estoquista', min: 1600, max: 2200 },
];

const regions = [
  { value: 'norte', label: 'Norte', adjustment: 0.85 },
  { value: 'nordeste', label: 'Nordeste', adjustment: 0.85 },
  { value: 'centro-oeste', label: 'Centro-Oeste', adjustment: 0.95 },
  { value: 'sudeste', label: 'Sudeste', adjustment: 1.1 },
  { value: 'sul', label: 'Sul', adjustment: 1.0 },
];

const averageExpenses = {
  transporte: 300,
  alimentacao: 500,
  lazer: 200,
  cursos: 150,
  outros: 200,
};

export function Simulator({ onBack }: SimulatorProps) {
  const [occupation, setOccupation] = useState('');
  const [region, setRegion] = useState('');
  const [hours, setHours] = useState('');
  const [result, setResult] = useState<any>(null);

  const calculateSalary = () => {
    const occ = occupations.find((o) => o.value === occupation);
    const reg = regions.find((r) => r.value === region);
    
    if (!occ || !reg || !hours) return;

    const hoursNum = parseInt(hours);
    const hourlyRatio = hoursNum / 40; // Base 40 horas semanais
    
    const minSalary = Math.round(occ.min * reg.adjustment * hourlyRatio);
    const maxSalary = Math.round(occ.max * reg.adjustment * hourlyRatio);
    const avgSalary = Math.round((minSalary + maxSalary) / 2);

    // Descontos aproximados (INSS ~8%)
    const netSalary = Math.round(avgSalary * 0.92);

    const totalExpenses = Object.values(averageExpenses).reduce((a, b) => a + b, 0);
    const remaining = netSalary - totalExpenses;

    setResult({
      min: minSalary,
      max: maxSalary,
      avg: avgSalary,
      net: netSalary,
      expenses: totalExpenses,
      remaining: remaining,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="w-6 h-6" />
            Simulador de Salário
          </CardTitle>
          <CardDescription>
            Descubra quanto você pode ganhar e como planejar suas finanças
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="occupation">Ocupação</Label>
              <Select value={occupation} onValueChange={setOccupation}>
                <SelectTrigger id="occupation">
                  <SelectValue placeholder="Selecione uma ocupação" />
                </SelectTrigger>
                <SelectContent>
                  {occupations.map((occ) => (
                    <SelectItem key={occ.value} value={occ.value}>
                      {occ.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="region">Região</Label>
              <Select value={region} onValueChange={setRegion}>
                <SelectTrigger id="region">
                  <SelectValue placeholder="Selecione sua região" />
                </SelectTrigger>
                <SelectContent>
                  {regions.map((reg) => (
                    <SelectItem key={reg.value} value={reg.value}>
                      {reg.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="hours">Horas Semanais</Label>
              <Input
                id="hours"
                type="number"
                placeholder="Ex: 40"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                min="20"
                max="44"
              />
            </div>
          </div>

          <Button onClick={calculateSalary} disabled={!occupation || !region || !hours} className="w-full">
            Calcular Salário
          </Button>

          {result && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-primary/10 p-6 rounded-lg text-center">
                <p className="text-sm text-muted-foreground mb-2">Faixa Salarial Estimada</p>
                <div className="text-3xl font-bold text-primary">
                  R$ {result.min.toLocaleString()} - R$ {result.max.toLocaleString()}
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Média: R$ {result.avg.toLocaleString()} (bruto)
                </p>
                <p className="text-lg font-semibold mt-2">
                  Líquido: R$ {result.net.toLocaleString()}
                </p>
              </div>

              <div>
                <h3 className="font-bold mb-3 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Despesas Médias de Jovens
                </h3>
                <div className="space-y-3">
                  {Object.entries(averageExpenses).map(([key, value]) => {
                    const percentage = (value / result.net) * 100;
                    return (
                      <div key={key}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="capitalize">{key}</span>
                          <span className="font-medium">R$ {value}</span>
                        </div>
                        <Progress value={percentage} className="h-2" />
                      </div>
                    );
                  })}
                </div>
              </div>

              <Card className={result.remaining >= 0 ? 'bg-green-500/10' : 'bg-red-500/10'}>
                <CardContent className="p-4 text-center">
                  <p className="text-sm text-muted-foreground">Sobra no Fim do Mês</p>
                  <div className={`text-2xl font-bold ${result.remaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {result.remaining >= 0 ? '+' : ''}R$ {result.remaining.toLocaleString()}
                  </div>
                  {result.remaining < 0 && (
                    <p className="text-sm text-muted-foreground mt-2">
                      Você precisará reduzir despesas ou buscar renda extra
                    </p>
                  )}
                </CardContent>
              </Card>

              <div className="bg-accent/50 p-4 rounded-lg">
                <p className="text-sm">
                  💡 <strong>Dica:</strong> Os valores são estimativas baseadas em médias de mercado.
                  Salários podem variar conforme empresa, experiência e benefícios oferecidos.
                </p>
              </div>
            </div>
          )}

          <Button onClick={onBack} variant="outline" className="w-full">
            Voltar ao Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
