import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UserProfile } from '@/types';
import { User, MapPin, GraduationCap, Briefcase, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ProfileFormProps {
  onComplete: (profile: UserProfile) => void;
}

const interestOptions = [
  'Tecnologia', 'Vendas', 'Atendimento', 'Administração', 
  'Marketing', 'Logística', 'Saúde', 'Educação'
];

export function ProfileForm({ onComplete }: ProfileFormProps) {
  const { toast } = useToast();
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    age: 18,
    city: '',
    education: '',
    interests: [],
    availability: '',
    experiences: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!profile.name || !profile.city || profile.interests.length === 0) {
      toast({
        title: "Preencha os campos obrigatórios",
        description: "Nome, cidade e pelo menos uma área de interesse são necessários.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Perfil salvo! 🎉",
      description: "Agora vamos decolar juntos!",
    });
    
    onComplete(profile);
  };

  const toggleInterest = (interest: string) => {
    setProfile(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  return (
    <div className="min-h-screen bg-background p-6 flex items-center justify-center">
      <Card className="w-full max-w-2xl animate-slide-up">
        <CardHeader>
          <CardTitle className="text-3xl flex items-center gap-2">
            <User className="h-8 w-8 text-primary" />
            Crie seu Perfil
          </CardTitle>
          <CardDescription className="text-base">
            Vamos conhecer você para personalizar sua jornada
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Nome completo *</Label>
              <Input
                id="name"
                placeholder="Como você se chama?"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">Idade</Label>
                <Input
                  id="age"
                  type="number"
                  min="16"
                  max="24"
                  value={profile.age}
                  onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="city">
                  <MapPin className="inline h-4 w-4 mr-1" />
                  Cidade *
                </Label>
                <Input
                  id="city"
                  placeholder="Sua cidade"
                  value={profile.city}
                  onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="education">
                <GraduationCap className="inline h-4 w-4 mr-1" />
                Escolaridade
              </Label>
              <Input
                id="education"
                placeholder="Ex: Ensino Médio Completo"
                value={profile.education}
                onChange={(e) => setProfile({ ...profile, education: e.target.value })}
              />
            </div>

            <div className="space-y-3">
              <Label>
                <Briefcase className="inline h-4 w-4 mr-1" />
                Áreas de interesse * (escolha pelo menos 1)
              </Label>
              <div className="flex flex-wrap gap-2">
                {interestOptions.map((interest) => (
                  <Button
                    key={interest}
                    type="button"
                    variant={profile.interests.includes(interest) ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleInterest(interest)}
                  >
                    {interest}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="availability">
                <Clock className="inline h-4 w-4 mr-1" />
                Disponibilidade
              </Label>
              <Input
                id="availability"
                placeholder="Ex: Manhã e tarde, Segunda a sexta"
                value={profile.availability}
                onChange={(e) => setProfile({ ...profile, availability: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="experiences">Experiências anteriores</Label>
              <Textarea
                id="experiences"
                placeholder="Conte sobre trabalhos anteriores, projetos pessoais, voluntariado... Tudo conta!"
                value={profile.experiences}
                onChange={(e) => setProfile({ ...profile, experiences: e.target.value })}
                rows={4}
              />
            </div>

            <Button type="submit" size="lg" className="w-full">
              Salvar e Continuar
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
