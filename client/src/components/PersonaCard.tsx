import { Persona } from '@shared/attack-types';
import Brackets from './ui/brackets';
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
    <div className="relative glass-purple glass-glow p-4 h-full flex flex-col transition-all duration-300" data-testid={`persona-${persona.id}`}>
      <Brackets />
      
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="p-2 glass border-accent/20 text-accent-light">
          <Icon className="h-6 w-6" />
        </div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-tertiary glass px-2 py-1">
          {persona.attacks.length} attacks
        </span>
      </div>
      
      <h3 className="text-base font-bold font-mono text-primary uppercase tracking-wide mb-2">{persona.name}</h3>
      
      <p className="text-xs text-secondary mb-4 flex-1">{persona.description}</p>
      
      <div className="space-y-2 mb-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Pace</p>
        <p className="text-xs font-mono text-secondary">{persona.pace}</p>
      </div>
      
      <button 
        className="relative w-full glass glass-hover border-accent/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-primary transition-all duration-300 flex items-center justify-center gap-2 hover:text-accent-light"
        onClick={() => onExecute(persona)}
        data-testid={`execute-persona-${persona.id}`}
      >
        <Brackets />
        <Play className="h-3 w-3" />
        <span>Execute Persona</span>
      </button>
    </div>
  );
}
