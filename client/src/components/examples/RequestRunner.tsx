import RequestRunner from '../RequestRunner';
import { attacks } from '@/data/attacks';

export default function RequestRunnerExample() {
  return (
    <div className="p-6 bg-background">
      <div className="max-w-3xl">
        <RequestRunner 
          attack={attacks[0]}
          onExecute={(config) => console.log('Execute config:', config)}
        />
      </div>
    </div>
  );
}
