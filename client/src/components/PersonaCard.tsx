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
    <div className="relative border border-gray-700 bg-black/40 backdrop-blur-sm p-4 h-full flex flex-col" data-testid={`persona-${persona.id}`}>
      <Brackets />
      
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="p-2 border border-gray-700 bg-black/60" style={{ color: persona.color }}>
          <Icon className="h-6 w-6" />
        </div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 bg-white/5 px-2 py-1 border border-gray-700">
          {persona.attacks.length} attacks
        </span>
      </div>
      
      <h3 className="text-base font-bold font-mono text-white uppercase tracking-wide mb-2">{persona.name}</h3>
      
      <p className="text-xs text-gray-400 mb-4 flex-1">{persona.description}</p>
      
      <div className="space-y-2 mb-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500">Pace</p>
        <p className="text-xs font-mono text-gray-300">{persona.pace}</p>
      </div>
      
      <button 
        className="relative w-full border border-gray-700 bg-black/40 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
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
