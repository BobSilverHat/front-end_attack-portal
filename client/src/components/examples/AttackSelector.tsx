import { useState } from 'react';
import AttackSelector from '../AttackSelector';
import { attacks } from '@/data/attacks';

export default function AttackSelectorExample() {
  const [selected, setSelected] = useState(attacks[0]);
  
  return (
    <div className="p-6 bg-background">
      <div className="max-w-2xl">
        <h2 className="text-lg font-semibold mb-4">Attack Selector</h2>
        <AttackSelector 
          attacks={attacks} 
          selectedAttack={selected}
          onSelectAttack={(attack) => {
            setSelected(attack);
            console.log('Selected attack:', attack.name);
          }}
        />
      </div>
    </div>
  );
}
