import { Persona } from '@shared/attack-types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bot, UserCog, ShoppingCart, Skull, Database, Play } from 'lucide-react';

const iconMap = {
  Bot,
  UserCog,
  ShoppingCart,
  Skull,
  Database,
};

interface PersonaCardProps {
  persona: Persona;
  onExecute: (persona: Persona) => void;
}

export default function PersonaCard({ persona, onExecute }: PersonaCardProps) {
  const Icon = iconMap[persona.icon as keyof typeof iconMap] || Bot;
  
  return (
    <Card className="hover-elevate h-full flex flex-col" style={{ borderLeftWidth: '4px', borderLeftColor: persona.color }}>
      <CardHeader className="space-y-0 pb-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="p-3 rounded-lg bg-card" style={{ color: persona.color }}>
            <Icon className="h-6 w-6" />
          </div>
          <Badge variant="secondary">{persona.attacks.length} attacks</Badge>
        </div>
        <CardTitle className="text-lg">{persona.name}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 space-y-3">
        <p className="text-sm text-muted-foreground">{persona.description}</p>
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wide text-muted-foreground font-medium">Pace</p>
          <p className="text-xs font-mono">{persona.pace}</p>
        </div>
      </CardContent>
      <CardFooter>
        <Button 
          className="w-full" 
          onClick={() => onExecute(persona)}
          data-testid={`execute-persona-${persona.id}`}
        >
          <Play className="h-4 w-4 mr-2" />
          Execute Persona
        </Button>
      </CardFooter>
    </Card>
  );
}
