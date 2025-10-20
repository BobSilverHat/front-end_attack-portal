import { useState } from 'react';
import { Attack } from '@shared/attack-types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
      <Card>
        <CardContent className="p-12 text-center">
          <div className="text-muted-foreground">
            <Settings className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-sm">Select an attack or persona to configure and execute</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="space-y-0 pb-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <CardTitle className="text-lg">Request Configuration</CardTitle>
          <Button onClick={handleExecute} data-testid="button-execute-attack">
            <Play className="h-4 w-4 mr-2" />
            Execute Attack
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Select value={method} onValueChange={(value) => setMethod(value as typeof method)}>
            <SelectTrigger className="w-32 font-mono" data-testid="select-method">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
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
            className="flex-1 font-mono text-sm"
            placeholder="https://api.example.com/endpoint"
            data-testid="input-url"
          />
        </div>

        <Tabs defaultValue="headers" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="headers" data-testid="tab-headers">Headers</TabsTrigger>
            <TabsTrigger value="body" data-testid="tab-body">Body</TabsTrigger>
            <TabsTrigger value="auth" data-testid="tab-auth">Auth</TabsTrigger>
          </TabsList>
          <TabsContent value="headers" className="space-y-3">
            <Label>Request Headers (JSON)</Label>
            <Textarea 
              value={headers}
              onChange={(e) => setHeaders(e.target.value)}
              className="font-mono text-xs min-h-[200px]"
              placeholder='{\n  "Content-Type": "application/json"\n}'
              data-testid="textarea-headers"
            />
          </TabsContent>
          <TabsContent value="body" className="space-y-3">
            <Label>Request Body (JSON)</Label>
            <Textarea 
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="font-mono text-xs min-h-[200px]"
              placeholder='{\n  "key": "value"\n}'
              data-testid="textarea-body"
            />
          </TabsContent>
          <TabsContent value="auth" className="space-y-3">
            <Label>Authorization</Label>
            <Input 
              placeholder="Bearer token or API key"
              className="font-mono text-sm"
              data-testid="input-auth"
            />
            <p className="text-xs text-muted-foreground">
              Auth required: {attack.authRequired ? 'Yes' : 'No'}
            </p>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
