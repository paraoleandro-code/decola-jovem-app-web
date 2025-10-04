import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { UserProfile } from '@/types';
import { FileText, Download, Info } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import jsPDF from 'jspdf';
import confetti from 'canvas-confetti';

interface CurriculoCampeaoProps {
  profile: UserProfile;
  onComplete: () => void;
  onBack: () => void;
}

export function CurriculoCampeao({ profile, onComplete, onBack }: CurriculoCampeaoProps) {
  const { toast } = useToast();
  const [cvData, setCvData] = useLocalStorage('decola-cv-data', {
    objetivo: '',
    qualificacoes: '',
    experiencias: profile.experiences || '',
    educacao: profile.education || '',
    habilidades: '',
  });

  const [formData, setFormData] = useState(cvData);

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    const lineHeight = 7;
    let yPosition = 20;

    // Header
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text(profile.name, 105, yPosition, { align: 'center' });
    yPosition += 10;

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`${profile.age} anos | ${profile.city}`, 105, yPosition, { align: 'center' });
    yPosition += 8;
    doc.text(`Disponibilidade: ${profile.availability}`, 105, yPosition, { align: 'center' });
    yPosition += 15;

    // Objetivo
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('OBJETIVO', 20, yPosition);
    yPosition += lineHeight;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const objetivoLines = doc.splitTextToSize(formData.objetivo, 170);
    doc.text(objetivoLines, 20, yPosition);
    yPosition += objetivoLines.length * lineHeight + 5;

    // Qualificações
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('QUALIFICAÇÕES', 20, yPosition);
    yPosition += lineHeight;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const qualLines = doc.splitTextToSize(formData.qualificacoes, 170);
    doc.text(qualLines, 20, yPosition);
    yPosition += qualLines.length * lineHeight + 5;

    // Experiências
    if (formData.experiencias) {
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('EXPERIÊNCIAS', 20, yPosition);
      yPosition += lineHeight;
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const expLines = doc.splitTextToSize(formData.experiencias, 170);
      doc.text(expLines, 20, yPosition);
      yPosition += expLines.length * lineHeight + 5;
    }

    // Educação
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('EDUCAÇÃO', 20, yPosition);
    yPosition += lineHeight;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(formData.educacao, 20, yPosition);
    yPosition += lineHeight + 5;

    // Habilidades
    if (formData.habilidades) {
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('HABILIDADES', 20, yPosition);
      yPosition += lineHeight;
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const habLines = doc.splitTextToSize(formData.habilidades, 170);
      doc.text(habLines, 20, yPosition);
    }

    // Footer
    doc.setFontSize(8);
    doc.setTextColor(100);
    doc.text('Currículo gerado pelo Decola Jovem 🚀', 105, 280, { align: 'center' });

    doc.save(`CV_${profile.name.replace(/\s+/g, '_')}.pdf`);
    
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });

    toast({
      title: 'Currículo gerado! 🎉',
      description: 'Seu CV foi baixado com sucesso.',
    });
  };

  const handleSaveAndDownload = () => {
    setCvData(formData);
    generatePDF();
  };

  const handleCompleteModule = () => {
    setCvData(formData);
    onComplete();
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-6 h-6" />
            Currículo Campeão
          </CardTitle>
          <CardDescription>
            Crie um currículo profissional que destaque seu potencial
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <TooltipProvider>
            <div className="space-y-4">
              <div>
                <Label htmlFor="objetivo" className="flex items-center gap-2">
                  Objetivo Profissional
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="w-4 h-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">
                        Seja específico! Ex: "Busco oportunidade como Jovem Aprendiz na área
                        administrativa para desenvolver habilidades organizacionais."
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </Label>
                <Textarea
                  id="objetivo"
                  placeholder="Ex: Busco minha primeira oportunidade profissional..."
                  value={formData.objetivo}
                  onChange={(e) => handleChange('objetivo', e.target.value)}
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="qualificacoes" className="flex items-center gap-2">
                  Qualificações
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="w-4 h-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">
                        Liste suas soft skills e hard skills. Use bullet points (•) para
                        organizar melhor.
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </Label>
                <Textarea
                  id="qualificacoes"
                  placeholder="• Comunicação eficaz&#10;• Trabalho em equipe&#10;• Pacote Office básico"
                  value={formData.qualificacoes}
                  onChange={(e) => handleChange('qualificacoes', e.target.value)}
                  rows={5}
                />
              </div>

              <div>
                <Label htmlFor="experiencias">Experiências (mesmo informais)</Label>
                <Textarea
                  id="experiencias"
                  placeholder="Projetos escolares, trabalhos voluntários, cursos, etc."
                  value={formData.experiencias}
                  onChange={(e) => handleChange('experiencias', e.target.value)}
                  rows={4}
                />
              </div>

              <div>
                <Label htmlFor="educacao">Educação</Label>
                <Input
                  id="educacao"
                  placeholder="Ex: Ensino Médio completo - Escola XYZ"
                  value={formData.educacao}
                  onChange={(e) => handleChange('educacao', e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="habilidades">Habilidades Técnicas</Label>
                <Textarea
                  id="habilidades"
                  placeholder="Ex: Informática básica, Redes sociais, Atendimento ao cliente"
                  value={formData.habilidades}
                  onChange={(e) => handleChange('habilidades', e.target.value)}
                  rows={3}
                />
              </div>
            </div>
          </TooltipProvider>

          <div className="bg-accent/50 p-4 rounded-lg">
            <p className="text-sm">
              💡 <strong>Dica Campeã:</strong> Use palavras-chave da vaga que você quer. Se a
              empresa busca "proatividade", mencione situações onde você foi proativo!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="outline" onClick={onBack} className="flex-1">
              Voltar
            </Button>
            <Button onClick={handleSaveAndDownload} variant="secondary" className="flex-1 gap-2">
              <Download className="w-4 h-4" />
              Baixar PDF
            </Button>
            <Button onClick={handleCompleteModule} className="flex-1">
              Concluir Módulo 🚀
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
