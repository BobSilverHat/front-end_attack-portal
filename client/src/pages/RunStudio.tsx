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
import Brackets from '@/components/ui/brackets';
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
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="relative border-b border-gray-800 bg-black/60 backdrop-blur-sm">
        <Brackets />
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="p-2 border border-gray-700 bg-black/40">
              <Shield className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h1 className="text-base font-bold font-mono uppercase tracking-wide text-white">SALT SECURITY</h1>
              <p className="text-[10px] text-gray-400 uppercase tracking-[0.3em]">Red Team Attack Simulator</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {isExecuting && (
              <div className="flex items-center gap-2 text-xs text-accent uppercase tracking-[0.2em]">
                <Activity className="h-4 w-4 animate-pulse" />
                <span className="font-mono">Executing</span>
              </div>
            )}
            <ConfigPanel />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-6 max-w-screen-2xl mx-auto">
        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <MetricCard 
            label="Total Attacks" 
            value="1,520" 
            trend="+10%"
            subtitle="Last 24h: +150"
            icon={<Activity size={16} />}
          />
          <MetricCard 
            label="Blocked" 
            value="101" 
            trend="+8%"
            subtitle="Last 24h: +8"
          />
          <MetricCard 
            label="Suspicious" 
            value="326" 
            trend="+17%"
            subtitle="Last 24h: +48"
          />
          <MetricCard 
            label="Security Score" 
            value="99%" 
            trend="+2%"
          />
        </div>

        {/* Tabs */}
        <div className="relative border border-gray-700 bg-black/40 backdrop-blur-sm">
          <Brackets />
          <Tabs defaultValue="attacks" className="w-full">
            <div className="border-b border-gray-800 bg-black/60 px-4">
              <TabsList className="bg-transparent border-0 h-12">
                <TabsTrigger 
                  value="attacks" 
                  className="font-mono text-xs uppercase tracking-[0.2em] data-[state=active]:text-accent data-[state=active]:border-b-2 data-[state=active]:border-accent rounded-none bg-transparent"
                  data-testid="tab-attacks"
                >
                  Individual Attacks
                </TabsTrigger>
                <TabsTrigger 
                  value="personas" 
                  className="font-mono text-xs uppercase tracking-[0.2em] data-[state=active]:text-accent data-[state=active]:border-b-2 data-[state=active]:border-accent rounded-none bg-transparent"
                  data-testid="tab-personas"
                >
                  Attack Personas
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Attacks Tab */}
            <TabsContent value="attacks" className="p-6 m-0">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">Attack Library</p>
                  <AttackSelector 
                    attacks={attacks}
                    selectedAttack={selectedAttack}
                    onSelectAttack={setSelectedAttack}
                  />
                </div>
                <div className="space-y-6">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">Request Configuration</p>
                    <RequestRunner 
                      attack={selectedAttack}
                      onExecute={handleExecuteAttack}
                    />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">Execution Results</p>
                    <ExecutionDisplay result={executionResult} />
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Personas Tab */}
            <TabsContent value="personas" className="p-6 m-0">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-gray-400 mb-2">Pre-Configured Attack Personas</p>
                <p className="text-xs text-gray-500 mb-6 font-mono">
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
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6 border-t border-gray-800">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">Current Attack</p>
                    <RequestRunner 
                      attack={selectedAttack}
                      onExecute={handleExecuteAttack}
                    />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">Execution Results</p>
                    <ExecutionDisplay result={executionResult} />
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
