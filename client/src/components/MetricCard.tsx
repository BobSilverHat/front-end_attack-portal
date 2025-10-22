import Brackets from './ui/brackets';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: number | string;
  trend?: string;
  color?: 'blue' | 'green' | 'amber' | 'red' | 'neutral';
  subtitle?: string;
  icon?: React.ReactNode;
}

export default function MetricCard({ label, value, trend, subtitle, icon }: MetricCardProps) {
  const isPositiveTrend = trend?.startsWith('+');
  
  return (
    <div className="relative glass-purple glass-glow glass-hover p-4 transition-all duration-300" data-testid={`metric-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      <Brackets />
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="font-mono uppercase text-[11px] tracking-[0.3em] text-gray-400 mb-2">{label}</p>
          <p className="text-2xl font-bold text-white font-mono">{value}</p>
          {subtitle && (
            <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
          )}
        </div>
        {icon && (
          <div className="text-accent-light ml-2">
            {icon}
          </div>
        )}
      </div>
      {trend && (
        <div className={`flex items-center gap-1 mt-2 text-xs ${isPositiveTrend ? 'text-accent-light' : 'text-gray-400'}`}>
          {isPositiveTrend ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          <span className="font-mono">{trend}</span>
        </div>
      )}
    </div>
  );
}
