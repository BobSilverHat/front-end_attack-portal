import { Attack } from '@shared/attack-types';
import Brackets from './ui/brackets';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface AttackSelectorProps {
  attacks: Attack[];
  selectedAttack?: Attack;
  onSelectAttack: (attack: Attack) => void;
}

const methodColors = {
  GET: 'bg-blue-600',
  POST: 'bg-green-600',
  PUT: 'bg-amber-600',
  DELETE: 'bg-red-600',
  PATCH: 'bg-purple-600',
};

export default function AttackSelector({ attacks, selectedAttack, onSelectAttack }: AttackSelectorProps) {
  const categories = Array.from(new Set(attacks.map(a => a.category)));
  
  return (
    <div className="relative border border-gray-700 bg-black/40 backdrop-blur-sm">
      <Brackets />
      <ScrollArea className="h-[600px] p-4">
        <Accordion type="multiple" defaultValue={categories} className="w-full space-y-2">
          {categories.map((category) => {
            const categoryAttacks = attacks.filter(a => a.category === category);
            
            return (
              <AccordionItem key={category} value={category} className="border-gray-800">
                <AccordionTrigger className="font-mono text-xs uppercase tracking-[0.2em] text-gray-300 hover:text-white">
                  {category}
                  <span className="ml-2 text-[10px] bg-white/10 px-2 py-0.5 border border-gray-700">
                    {categoryAttacks.length}
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 pt-2">
                    {categoryAttacks.map((attack) => (
                      <div
                        key={attack.id}
                        className={`relative border p-3 cursor-pointer transition-colors ${
                          selectedAttack?.id === attack.id 
                            ? 'border-accent bg-white/10' 
                            : 'border-gray-700 bg-black/20 hover:bg-white/5'
                        }`}
                        onClick={() => onSelectAttack(attack)}
                        data-testid={`attack-${attack.id}`}
                      >
                        {selectedAttack?.id === attack.id && <Brackets />}
                        <div className="flex items-start gap-2">
                          <span className={`${methodColors[attack.method]} px-2 py-0.5 text-white text-[10px] font-mono shrink-0`}>
                            {attack.method}
                          </span>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-mono text-sm font-medium text-white mb-1">{attack.name}</h4>
                            <p className="text-xs text-gray-400 line-clamp-2 mb-1">
                              {attack.description}
                            </p>
                            <p className="text-[11px] font-mono text-gray-500 truncate">
                              {attack.endpoint}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </ScrollArea>
    </div>
  );
}
