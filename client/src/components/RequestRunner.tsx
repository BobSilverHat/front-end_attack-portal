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
      <div className="relative border border-gray-700 bg-black/40 backdrop-blur-sm p-12">
        <Brackets />
        <div className="text-center text-gray-400">
          <Settings className="h-12 w-12 mx-auto mb-4 opacity-30" />
          <p className="text-xs uppercase tracking-[0.2em]">Select an attack or persona to configure</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative border border-gray-700 bg-black/40 backdrop-blur-sm">
      <Brackets />
      <div className="border-b border-gray-800 px-4 py-3 bg-black/60 flex items-center justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-gray-400">Request Configuration</p>
        <button 
          onClick={handleExecute}
          className="relative border border-gray-700 bg-black/40 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-white hover:bg-white/10 transition-colors flex items-center gap-2"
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
            <SelectTrigger className="w-32 font-mono bg-black/60 border-gray-700" data-testid="select-method">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-black/95 border-gray-700">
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
            className="flex-1 font-mono text-xs bg-black/60 border-gray-700 text-gray-300"
            placeholder="https://api.example.com/endpoint"
            data-testid="input-url"
          />
        </div>

        <Tabs defaultValue="headers" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-black/60 border border-gray-800">
            <TabsTrigger 
              value="headers" 
              className="font-mono text-[11px] uppercase tracking-[0.2em] data-[state=active]:bg-white/10"
              data-testid="tab-headers"
            >
              Headers
            </TabsTrigger>
            <TabsTrigger 
              value="body" 
              className="font-mono text-[11px] uppercase tracking-[0.2em] data-[state=active]:bg-white/10"
              data-testid="tab-body"
            >
              Body
            </TabsTrigger>
            <TabsTrigger 
              value="auth" 
              className="font-mono text-[11px] uppercase tracking-[0.2em] data-[state=active]:bg-white/10"
              data-testid="tab-auth"
            >
              Auth
            </TabsTrigger>
          </TabsList>
          <TabsContent value="headers" className="space-y-2 mt-3">
            <label className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500">Request Headers (JSON)</label>
            <Textarea 
              value={headers}
              onChange={(e) => setHeaders(e.target.value)}
              className="font-mono text-xs min-h-[200px] bg-black/60 border-gray-700 text-gray-300"
              placeholder='{\n  "Content-Type": "application/json"\n}'
              data-testid="textarea-headers"
            />
          </TabsContent>
          <TabsContent value="body" className="space-y-2 mt-3">
            <label className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500">Request Body (JSON)</label>
            <Textarea 
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="font-mono text-xs min-h-[200px] bg-black/60 border-gray-700 text-gray-300"
              placeholder='{\n  "key": "value"\n}'
              data-testid="textarea-body"
            />
          </TabsContent>
          <TabsContent value="auth" className="space-y-2 mt-3">
            <label className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500">Authorization</label>
            <Input 
              placeholder="Bearer token or API key"
              className="font-mono text-xs bg-black/60 border-gray-700 text-gray-300"
              data-testid="input-auth"
            />
            <p className="text-[11px] text-gray-500 font-mono">
              Auth required: {attack.authRequired ? 'Yes' : 'No'}
            </p>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
