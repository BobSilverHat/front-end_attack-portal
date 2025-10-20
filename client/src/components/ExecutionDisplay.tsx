import { ExecutionResult } from '@shared/attack-types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Clock, Activity, CheckCircle, XCircle, AlertTriangle, Shield } from 'lucide-react';

interface ExecutionDisplayProps {
  result?: ExecutionResult;
}

const statusConfig = {
  running: { color: 'text-blue-500', icon: Activity, label: 'Running' },
  success: { color: 'text-green-500', icon: CheckCircle, label: 'Success' },
  error: { color: 'text-red-500', icon: XCircle, label: 'Error' },
  blocked: { color: 'text-red-500', icon: Shield, label: 'Blocked' },
};

export default function ExecutionDisplay({ result }: ExecutionDisplayProps) {
  if (!result) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <div className="text-muted-foreground">
            <Activity className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-sm">Execute an attack to see results</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const StatusIcon = statusConfig[result.status].icon;

  return (
    <Card>
      <CardHeader className="space-y-0 pb-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <CardTitle className="text-lg">Execution Results</CardTitle>
          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-2 ${statusConfig[result.status].color}`}>
              <StatusIcon className="h-4 w-4" />
              <span className="text-sm font-medium">{statusConfig[result.status].label}</span>
            </div>
            {result.duration && (
              <Badge variant="secondary" className="gap-1">
                <Clock className="h-3 w-3" />
                {result.duration}ms
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Attack</p>
            <p className="font-medium">{result.attackName}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Timestamp</p>
            <p className="font-mono text-xs">{result.timestamp}</p>
          </div>
        </div>

        <Tabs defaultValue="request" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="request">Request</TabsTrigger>
            <TabsTrigger value="response">Response</TabsTrigger>
          </TabsList>
          <TabsContent value="request" className="space-y-3">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge className="bg-blue-600 text-white font-mono text-xs">
                  {result.request.method}
                </Badge>
                <span className="font-mono text-xs text-muted-foreground truncate">
                  {result.request.url}
                </span>
              </div>
              {result.request.headers && (
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">Headers</p>
                  <ScrollArea className="h-32">
                    <pre className="text-xs font-mono p-3 bg-muted rounded-md">
                      {JSON.stringify(result.request.headers, null, 2)}
                    </pre>
                  </ScrollArea>
                </div>
              )}
              {result.request.body && (
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">Body</p>
                  <ScrollArea className="h-32">
                    <pre className="text-xs font-mono p-3 bg-muted rounded-md">
                      {result.request.body}
                    </pre>
                  </ScrollArea>
                </div>
              )}
            </div>
          </TabsContent>
          <TabsContent value="response" className="space-y-3">
            {result.response ? (
              <div className="space-y-2">
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">Status</p>
                  <Badge variant={result.response.status >= 400 ? 'destructive' : 'secondary'}>
                    {result.response.status}
                  </Badge>
                </div>
                {result.response.body && (
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">Body</p>
                    <ScrollArea className="h-48">
                      <pre className="text-xs font-mono p-3 bg-muted rounded-md">
                        {result.response.body}
                      </pre>
                    </ScrollArea>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <AlertTriangle className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No response received</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
