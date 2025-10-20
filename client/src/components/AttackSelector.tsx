import { Attack } from '@shared/attack-types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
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
    <ScrollArea className="h-[600px]">
      <Accordion type="multiple" defaultValue={categories} className="w-full">
        {categories.map((category) => {
          const categoryAttacks = attacks.filter(a => a.category === category);
          
          return (
            <AccordionItem key={category} value={category}>
              <AccordionTrigger className="text-sm font-semibold">
                {category}
                <Badge variant="secondary" className="ml-2">
                  {categoryAttacks.length}
                </Badge>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2">
                  {categoryAttacks.map((attack) => (
                    <Card
                      key={attack.id}
                      className={`p-4 cursor-pointer hover-elevate active-elevate-2 ${
                        selectedAttack?.id === attack.id ? 'border-cyber-blue' : ''
                      }`}
                      onClick={() => onSelectAttack(attack)}
                      data-testid={`attack-${attack.id}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge className={`${methodColors[attack.method]} text-white text-xs font-mono`}>
                              {attack.method}
                            </Badge>
                            <h4 className="text-sm font-medium truncate">{attack.name}</h4>
                          </div>
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {attack.description}
                          </p>
                          <p className="text-xs font-mono text-muted-foreground mt-2 truncate">
                            {attack.endpoint}
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </ScrollArea>
  );
}
