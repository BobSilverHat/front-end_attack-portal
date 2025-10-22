import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import Brackets from './ui/brackets';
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
        <button 
          className="relative glass glass-hover border-accent/20 p-2 transition-all duration-300 text-accent-light"
          data-testid="button-config"
        >
          <Brackets />
          <Settings className="h-5 w-5" />
        </button>
      </DialogTrigger>
      <DialogContent className="glass-heavy border-accent/20 text-white">
        <DialogHeader>
          <DialogTitle className="font-mono text-white uppercase tracking-wide">Configuration</DialogTitle>
          <DialogDescription className="text-gray-400 text-xs">
            Configure the orchestrator backend URL for attack execution
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <label className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-400">
              Orchestrator Base URL
            </label>
            <Input
              value={orchestratorUrl}
              onChange={(e) => setOrchestratorUrl(e.target.value)}
              placeholder="http://localhost:3000"
              className="font-mono text-sm bg-black/60 border-gray-700 text-gray-300"
              data-testid="input-orchestrator-url"
            />
            <p className="text-xs text-gray-500 font-mono">
              Base URL for POST /runs and GET /runs/:id endpoints
            </p>
          </div>
          <div className="flex justify-end gap-2">
            <button
              onClick={() => setOpen(false)}
              className="relative glass glass-hover border-accent/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-gray-300 transition-all duration-300"
            >
              <Brackets />
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="relative glass-purple glass-hover border-accent/30 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white transition-all duration-300"
              data-testid="button-save-config"
            >
              <Brackets />
              Save
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
