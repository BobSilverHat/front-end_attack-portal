import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: number | string;
  trend?: string;
  color?: 'blue' | 'green' | 'amber' | 'red' | 'neutral';
  subtitle?: string;
}

const colorClasses = {
  blue: 'text-cyber-blue',
  green: 'text-cyber-green',
  amber: 'text-cyber-amber',
  red: 'text-cyber-red',
  neutral: 'text-foreground',
};

export default function MetricCard({ label, value, trend, color = 'neutral', subtitle }: MetricCardProps) {
  const isPositiveTrend = trend?.startsWith('+');
  
  return (
    <Card className="hover-elevate">
      <CardContent className="p-6">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-wide text-muted-foreground font-medium">
            {label}
          </p>
          <div className="flex items-end justify-between gap-2">
            <div className={`text-4xl font-bold font-display ${colorClasses[color]}`}>
              {value}
            </div>
            {trend && (
              <div className={`flex items-center gap-1 text-sm font-medium ${isPositiveTrend ? 'text-cyber-green' : 'text-cyber-red'}`}>
                {isPositiveTrend ? (
                  <TrendingUp className="h-4 w-4" />
                ) : (
                  <TrendingDown className="h-4 w-4" />
                )}
                <span>{trend}</span>
              </div>
            )}
          </div>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
