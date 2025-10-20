import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Settings } from 'lucide-react';

export default function ConfigPanel() {
  const [orchestratorUrl, setOrchestratorUrl] = useState('http://localhost:3000');
  const [open, setOpen] = useState(false);

  const handleSave = () => {
    console.log('Saving orchestrator URL:', orchestratorUrl);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" data-testid="button-config">
          <Settings className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Configuration</DialogTitle>
          <DialogDescription>
            Configure the orchestrator backend URL for attack execution
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="orchestrator-url">Orchestrator Base URL</Label>
            <Input
              id="orchestrator-url"
              value={orchestratorUrl}
              onChange={(e) => setOrchestratorUrl(e.target.value)}
              placeholder="http://localhost:3000"
              className="font-mono text-sm"
              data-testid="input-orchestrator-url"
            />
            <p className="text-xs text-muted-foreground">
              Base URL for POST /runs and GET /runs/:id endpoints
            </p>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} data-testid="button-save-config">
              Save Configuration
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
