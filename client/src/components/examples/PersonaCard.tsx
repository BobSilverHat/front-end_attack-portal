import PersonaCard from '../PersonaCard';
import { personas } from '@/data/attacks';

export default function PersonaCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6 bg-background">
      {personas.slice(0, 3).map((persona) => (
        <PersonaCard
          key={persona.id}
          persona={persona}
          onExecute={(p) => console.log('Executing persona:', p.name)}
        />
      ))}
    </div>
  );
}
