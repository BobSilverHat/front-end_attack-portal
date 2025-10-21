import { ExecutionResult } from '@shared/attack-types';
import Brackets from './ui/brackets';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Clock, Activity, CheckCircle, XCircle, Shield } from 'lucide-react';

interface ExecutionDisplayProps {
  result?: ExecutionResult;
}

const statusConfig = {
  running: { color: 'text-blue-500', icon: Activity, label: 'Running' },
  success: { color: 'text-green-500', icon: CheckCircle, label: 'Success' },
  error: { color: 'text-red-500', icon: XCircle, label: 'Error' },
  blocked: { color: 'text-accent', icon: Shield, label: 'Blocked' },
};

export default function ExecutionDisplay({ result }: ExecutionDisplayProps) {
  if (!result) {
    return (
      <div className="relative border border-gray-700 bg-black/40 backdrop-blur-sm p-12">
        <Brackets />
        <div className="text-center text-gray-400">
          <Activity className="h-12 w-12 mx-auto mb-4 opacity-30" />
          <p className="text-xs uppercase tracking-[0.2em]">Execute an attack to see results</p>
        </div>
      </div>
    );
  }

  const StatusIcon = statusConfig[result.status].icon;

  return (
    <div className="relative border border-gray-700 bg-black/40 backdrop-blur-sm">
      <Brackets />
      <div className="border-b border-gray-800 px-4 py-3 bg-black/60 flex items-center justify-between flex-wrap gap-3">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-gray-400">Execution Results</p>
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-2 ${statusConfig[result.status].color}`}>
            <StatusIcon className="h-4 w-4" />
            <span className="font-mono text-xs uppercase tracking-[0.2em]">{statusConfig[result.status].label}</span>
          </div>
          {result.duration && (
            <div className="flex items-center gap-1.5 text-xs text-gray-400 border border-gray-700 px-2 py-0.5 bg-black/40">
              <Clock className="h-3 w-3" />
              <span className="font-mono">{result.duration}ms</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-1">Attack</p>
            <p className="font-mono text-sm text-white font-medium">{result.attackName}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-1">Timestamp</p>
            <p className="font-mono text-xs text-gray-300">{new Date(result.timestamp).toLocaleString()}</p>
          </div>
        </div>

        <Tabs defaultValue="request" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-black/60 border border-gray-800">
            <TabsTrigger 
              value="request"
              className="font-mono text-[11px] uppercase tracking-[0.2em] data-[state=active]:bg-white/10"
            >
              Request
            </TabsTrigger>
            <TabsTrigger 
              value="response"
              className="font-mono text-[11px] uppercase tracking-[0.2em] data-[state=active]:bg-white/10"
            >
              Response
            </TabsTrigger>
          </TabsList>
          <TabsContent value="request" className="space-y-3 mt-3">
            <div className="flex items-center gap-2">
              <span className="bg-blue-600 px-2 py-0.5 text-white font-mono text-[10px]">
                {result.request.method}
              </span>
              <span className="font-mono text-xs text-gray-400 truncate flex-1">
                {result.request.url}
              </span>
            </div>
            {result.request.headers && (
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-2">Headers</p>
                <ScrollArea className="h-32">
                  <pre className="text-xs font-mono p-3 bg-black/60 border border-gray-800 text-gray-300">
                    {JSON.stringify(result.request.headers, null, 2)}
                  </pre>
                </ScrollArea>
              </div>
            )}
            {result.request.body && (
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-2">Body</p>
                <ScrollArea className="h-32">
                  <pre className="text-xs font-mono p-3 bg-black/60 border border-gray-800 text-gray-300">
                    {result.request.body}
                  </pre>
                </ScrollArea>
              </div>
            )}
          </TabsContent>
          <TabsContent value="response" className="space-y-3 mt-3">
            {result.response ? (
              <div className="space-y-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-2">Status</p>
                  <span className={`px-2 py-1 text-xs font-mono border ${
                    result.response.status >= 400 
                      ? 'border-red-600 bg-red-600/20 text-red-400' 
                      : 'border-green-600 bg-green-600/20 text-green-400'
                  }`}>
                    {result.response.status}
                  </span>
                </div>
                {result.response.body && (
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-2">Body</p>
                    <ScrollArea className="h-48">
                      <pre className="text-xs font-mono p-3 bg-black/60 border border-gray-800 text-gray-300">
                        {result.response.body}
                      </pre>
                    </ScrollArea>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <XCircle className="h-8 w-8 mx-auto mb-2 opacity-30" />
                <p className="text-xs uppercase tracking-[0.2em]">No response received</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
