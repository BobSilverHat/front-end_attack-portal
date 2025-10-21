import { useState } from 'react';
import { Attack, Persona, ExecutionResult } from '@shared/attack-types';
import { attacks, personas } from '@/data/attacks';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import MetricCard from '@/components/MetricCard';
import AttackSelector from '@/components/AttackSelector';
import PersonaCard from '@/components/PersonaCard';
import RequestRunner from '@/components/RequestRunner';
import ExecutionDisplay from '@/components/ExecutionDisplay';
import ConfigPanel from '@/components/ConfigPanel';
import { Shield, Activity } from 'lucide-react';

export default function RunStudio() {
  const [selectedAttack, setSelectedAttack] = useState<Attack | undefined>();
  const [executionResult, setExecutionResult] = useState<ExecutionResult | undefined>();
  const [isExecuting, setIsExecuting] = useState(false);

  const handleExecuteAttack = async (config: any) => {
    setIsExecuting(true);
    console.log('Executing attack with config:', config);

    setTimeout(() => {
      const mockResult: ExecutionResult = {
        id: `exec-${Date.now()}`,
        attackId: selectedAttack?.id || 'unknown',
        attackName: selectedAttack?.name || 'Unknown Attack',
        timestamp: new Date().toISOString(),
        status: Math.random() > 0.5 ? 'blocked' : 'success',
        statusCode: Math.random() > 0.5 ? 403 : 200,
        duration: Math.floor(Math.random() * 500) + 100,
        request: {
          method: config.method || 'GET',
          url: config.url || '',
          headers: config.headers ? JSON.parse(config.headers) : undefined,
          body: config.body,
        },
        response: {
          status: Math.random() > 0.5 ? 403 : 200,
          body: JSON.stringify({
            message: Math.random() > 0.5 ? 'Attack blocked by security system' : 'Request completed',
            timestamp: new Date().toISOString(),
          }, null, 2),
        },
      };
      
      setExecutionResult(mockResult);
      setIsExecuting(false);
    }, 1500);
  };

  const handleExecutePersona = (persona: Persona) => {
    console.log('Executing persona:', persona.name);
    const firstAttackId = persona.attacks[0];
    const attack = attacks.find(a => a.id === firstAttackId);
    if (attack) {
      setSelectedAttack(attack);
      setTimeout(() => {
        handleExecuteAttack({
          method: attack.method,
          url: attack.endpoint,
          headers: JSON.stringify(attack.headers || {}, null, 2),
          body: attack.body,
        });
      }, 500);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <Shield className="h-6 w-6 text-cyber-blue" />
            <div>
              <h1 className="text-lg font-bold font-display">SALT SECURITY</h1>
              <p className="text-xs text-muted-foreground">Red Team Attack Simulator</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isExecuting && (
              <div className="flex items-center gap-2 text-sm text-cyber-blue">
                <Activity className="h-4 w-4 animate-pulse" />
                <span>Executing...</span>
              </div>
            )}
            <ConfigPanel />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8 max-w-screen-2xl">
        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <MetricCard 
            label="Total Attacks" 
            value="1,520" 
            trend="+10%"
            color="blue"
            subtitle="Last 24h: +150"
          />
          <MetricCard 
            label="Blocked" 
            value="101" 
            trend="+8%"
            color="red"
            subtitle="Last 24h: +8"
          />
          <MetricCard 
            label="Suspicious" 
            value="326" 
            trend="+17%"
            color="amber"
            subtitle="Last 24h: +48"
          />
          <MetricCard 
            label="Security Score" 
            value="99%" 
            trend="+2%"
            color="green"
          />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="attacks" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="attacks" data-testid="tab-attacks">
              Individual Attacks
            </TabsTrigger>
            <TabsTrigger value="personas" data-testid="tab-personas">
              Attack Personas
            </TabsTrigger>
          </TabsList>

          {/* Attacks Tab */}
          <TabsContent value="attacks" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h2 className="text-xl font-semibold mb-4">Attack Library</h2>
                <AttackSelector 
                  attacks={attacks}
                  selectedAttack={selectedAttack}
                  onSelectAttack={setSelectedAttack}
                />
              </div>
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-4">Request Configuration</h2>
                  <RequestRunner 
                    attack={selectedAttack}
                    onExecute={handleExecuteAttack}
                  />
                </div>
                <div>
                  <h2 className="text-xl font-semibold mb-4">Execution Results</h2>
                  <ExecutionDisplay result={executionResult} />
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Personas Tab */}
          <TabsContent value="personas" className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-4">Pre-Configured Attack Personas</h2>
              <p className="text-sm text-muted-foreground mb-6">
                Execute coordinated attack sequences simulating real-world threat actors
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {personas.map((persona) => (
                  <PersonaCard
                    key={persona.id}
                    persona={persona}
                    onExecute={handleExecutePersona}
                  />
                ))}
              </div>
            </div>
            {selectedAttack && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h2 className="text-xl font-semibold mb-4">Current Attack</h2>
                  <RequestRunner 
                    attack={selectedAttack}
                    onExecute={handleExecuteAttack}
                  />
                </div>
                <div>
                  <h2 className="text-xl font-semibold mb-4">Execution Results</h2>
                  <ExecutionDisplay result={executionResult} />
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
