import ConfigPanel from '../ConfigPanel';

export default function ConfigPanelExample() {
  return (
    <div className="p-6 bg-background flex items-center justify-center min-h-[200px]">
      <div className="text-center space-y-4">
        <p className="text-sm text-muted-foreground">Click the settings button to open configuration</p>
        <ConfigPanel />
      </div>
    </div>
  );
}
