import { useState } from 'react';
import { Attack } from '@shared/attack-types';
import Brackets from './ui/brackets';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Play, Settings } from 'lucide-react';

interface RequestRunnerProps {
  attack?: Attack;
  onExecute: (config: any) => void;
}

export default function RequestRunner({ attack, onExecute }: RequestRunnerProps) {
  const [method, setMethod] = useState<'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'>(attack?.method || 'GET');
  const [url, setUrl] = useState(attack?.endpoint || '');
  const [headers, setHeaders] = useState(JSON.stringify(attack?.headers || {}, null, 2));
  const [body, setBody] = useState(attack?.body || '');

  const handleExecute = () => {
    console.log('Executing attack with config:', { method, url, headers, body });
    onExecute({ method, url, headers, body });
  };

  if (!attack) {
    return (
      <div className="relative glass-purple glass-glow p-12">
        <Brackets />
        <div className="text-center text-secondary">
          <Settings className="h-12 w-12 mx-auto mb-4 opacity-30" />
          <p className="text-xs uppercase tracking-[0.2em]">Select an attack or persona to configure</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative glass-purple glass-glow">
      <Brackets />
      <div className="glass border-b border-accent/10 px-4 py-3 flex items-center justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-tertiary">Request Configuration</p>
        <button 
          onClick={handleExecute}
          className="relative glass glass-hover border-accent/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-primary transition-all duration-300 flex items-center gap-2 hover:text-accent-light"
          data-testid="button-execute-attack"
        >
          <Brackets />
          <Play className="h-3 w-3" />
          <span>Execute</span>
        </button>
      </div>
      
      <div className="p-4 space-y-4">
        <div className="flex gap-2">
          <Select value={method} onValueChange={(value) => setMethod(value as typeof method)}>
            <SelectTrigger className="w-32 font-mono glass border-accent/20 text-primary" data-testid="select-method">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="glass-heavy border-accent/20 text-primary">
              <SelectItem value="GET">GET</SelectItem>
              <SelectItem value="POST">POST</SelectItem>
              <SelectItem value="PUT">PUT</SelectItem>
              <SelectItem value="DELETE">DELETE</SelectItem>
              <SelectItem value="PATCH">PATCH</SelectItem>
            </SelectContent>
          </Select>
          <Input 
            value={url} 
            onChange={(e) => setUrl(e.target.value)}
            className="flex-1 font-mono text-xs glass border-accent/20 text-primary"
            placeholder="https://api.example.com/endpoint"
            data-testid="input-url"
          />
        </div>

        <Tabs defaultValue="headers" className="w-full">
          <TabsList className="grid w-full grid-cols-3 glass border border-accent/10">
            <TabsTrigger 
              value="headers" 
              className="font-mono text-[11px] uppercase tracking-[0.2em] data-[state=active]:glass-purple text-secondary"
              data-testid="tab-headers"
            >
              Headers
            </TabsTrigger>
            <TabsTrigger 
              value="body" 
              className="font-mono text-[11px] uppercase tracking-[0.2em] data-[state=active]:glass-purple text-secondary"
              data-testid="tab-body"
            >
              Body
            </TabsTrigger>
            <TabsTrigger 
              value="auth" 
              className="font-mono text-[11px] uppercase tracking-[0.2em] data-[state=active]:glass-purple text-secondary"
              data-testid="tab-auth"
            >
              Auth
            </TabsTrigger>
          </TabsList>
          <TabsContent value="headers" className="space-y-2 mt-3">
            <label className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Request Headers (JSON)</label>
            <Textarea 
              value={headers}
              onChange={(e) => setHeaders(e.target.value)}
              className="font-mono text-xs min-h-[200px] glass border-accent/20 text-primary"
              placeholder='{\n  "Content-Type": "application/json"\n}'
              data-testid="textarea-headers"
            />
          </TabsContent>
          <TabsContent value="body" className="space-y-2 mt-3">
            <label className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Request Body (JSON)</label>
            <Textarea 
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="font-mono text-xs min-h-[200px] glass border-accent/20 text-primary"
              placeholder='{\n  "key": "value"\n}'
              data-testid="textarea-body"
            />
          </TabsContent>
          <TabsContent value="auth" className="space-y-2 mt-3">
            <label className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Authorization</label>
            <Input 
              placeholder="Bearer token or API key"
              className="font-mono text-xs glass border-accent/20 text-primary"
              data-testid="input-auth"
            />
            <p className="text-[11px] text-muted font-mono">
              Auth required: {attack.authRequired ? 'Yes' : 'No'}
            </p>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
