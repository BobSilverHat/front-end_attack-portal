import { useState, useMemo } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { ChevronDown, Activity, TrendingUp, TrendingDown, Clock } from 'lucide-react';
import Brackets from '@/components/ui/brackets';
import MetricCard from '@/components/MetricCard';

type TimeInterval = '1h' | '6h' | '24h' | '7d' | '30d';

const INTERVAL_LABELS: Record<TimeInterval, string> = {
  '1h': 'Last 1 hour',
  '6h': 'Last 6 hours',
  '24h': 'Last 24 hours',
  '7d': 'Last 7 days',
  '30d': 'Last 30 days',
};

// Data generators for realistic API security metrics
function generateRequestsOverTime() {
  const data = [];
  const baseValue = 50000;
  for (let i = 0; i < 24; i++) {
    const hour = i < 10 ? `0${i}:00` : `${i}:00`;
    const variance = Math.random() * 30000;
    const spike = i === 14 || i === 15 ? 80000 : 0; // Attack spike
    data.push({
      time: hour,
      requests: Math.floor(baseValue + variance + spike),
      attacks: Math.floor((baseValue + variance + spike) * 0.02), // 2% are attacks
    });
  }
  return data;
}

function generateResponseTimeDistribution() {
  return [
    { range: '0-100ms', count: 45000 },
    { range: '100-200ms', count: 82000 },
    { range: '200-500ms', count: 35000 },
    { range: '500ms-1s', count: 12000 },
    { range: '1s-2s', count: 5000 },
    { range: '>2s', count: 2000 },
  ];
}

function generateTopEndpoints() {
  return [
    { endpoint: '/api/users/login', requests: 125000, attacks: 2500 },
    { endpoint: '/api/products/search', requests: 98000, attacks: 150 },
    { endpoint: '/api/cart/checkout', requests: 87000, attacks: 1200 },
    { endpoint: '/api/auth/refresh', requests: 76000, attacks: 890 },
    { endpoint: '/api/users/profile', requests: 54000, attacks: 430 },
  ];
}

function generateMethodData() {
  return [
    { method: 'GET', count: 180000 },
    { method: 'POST', count: 95000 },
    { method: 'PUT', count: 42000 },
    { method: 'DELETE', count: 18000 },
    { method: 'PATCH', count: 8000 },
  ];
}

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  height?: string;
}

function ChartCard({ title, children, height = 'h-80' }: ChartCardProps) {
  return (
    <div className={`relative glass-purple glass-glow ${height} flex flex-col transition-all duration-300`}>
      <Brackets />
      <div className="glass border-b border-accent/10 px-4 py-3 flex-shrink-0">
        <p className="uppercase text-[10px] tracking-[0.35em] text-gray-400 font-mono">{title}</p>
      </div>
      <div className="flex-1 p-4 min-h-0">{children}</div>
    </div>
  );
}

export default function Analytics() {
  const [timeInterval, setTimeInterval] = useState<TimeInterval>('24h');
  const [isIntervalOpen, setIsIntervalOpen] = useState(false);

  const requestsOverTimeData = useMemo(() => generateRequestsOverTime(), []);
  const responseTimeData = useMemo(() => generateResponseTimeDistribution(), []);
  const topEndpointsData = useMemo(() => generateTopEndpoints(), []);
  const methodData = useMemo(() => generateMethodData(), []);

  return (
    <div className="min-h-screen bg-primary text-primary p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold font-mono uppercase tracking-wide text-primary">
          API Security Analytics
        </h1>
        
        {/* Time Interval Selector */}
        <div className="relative">
          <button
            onClick={() => setIsIntervalOpen(!isIntervalOpen)}
            className="relative h-9 w-[180px] glass glass-hover border-accent/20 px-3 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-gray-300 transition-all duration-300"
            data-testid="button-time-interval"
          >
            <Brackets />
            <span className="font-mono">{INTERVAL_LABELS[timeInterval]}</span>
            <ChevronDown
              size={14}
              className={`transition-transform ${isIntervalOpen ? 'rotate-180' : ''}`}
            />
          </button>
          {isIntervalOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setIsIntervalOpen(false)} />
              <div className="absolute top-full right-0 mt-1 w-[180px] glass-heavy border border-accent/20 z-20">
                <Brackets />
                {(Object.keys(INTERVAL_LABELS) as TimeInterval[]).map((interval) => (
                  <button
                    key={interval}
                    onClick={() => {
                      setTimeInterval(interval);
                      setIsIntervalOpen(false);
                    }}
                    className={`w-full px-3 py-2 text-left text-xs uppercase tracking-[0.2em] transition-all duration-300 font-mono ${
                      timeInterval === interval
                        ? 'glass-purple text-white'
                        : 'text-gray-400 hover:glass hover:text-gray-300'
                    }`}
                    data-testid={`interval-${interval}`}
                  >
                    {INTERVAL_LABELS[interval]}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <MetricCard
          label="Total API Requests"
          value="2.4M"
          trend="+12.5%"
          icon={<Activity size={16} />}
        />
        <MetricCard
          label="Attack Attempts"
          value="48.2K"
          trend="+35.2%"
          icon={<TrendingUp size={16} />}
        />
        <MetricCard
          label="Avg Response Time"
          value="145ms"
          trend="-8.3%"
          icon={<Clock size={16} />}
        />
        <MetricCard
          label="Blocked Threats"
          value="99.2%"
          trend="+2.1%"
          icon={<TrendingDown size={16} />}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6">
        {/* Row 1: Requests Over Time */}
        <ChartCard title="API Requests Over Time" height="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={requestsOverTimeData}>
              <defs>
                <linearGradient id="requestsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="attacksGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C4B5FD" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#C4B5FD" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis
                dataKey="time"
                stroke="#6b7280"
                style={{ fontSize: '11px', fontFamily: 'monospace' }}
              />
              <YAxis stroke="#6b7280" style={{ fontSize: '11px', fontFamily: 'monospace' }} />
              <Tooltip
                contentStyle={{
                  background: 'rgba(0, 0, 0, 0.9)',
                  border: '1px solid rgba(124, 58, 237, 0.3)',
                  borderRadius: '0',
                  fontFamily: 'monospace',
                  fontSize: '12px',
                  backdropFilter: 'blur(10px)',
                }}
                labelStyle={{ color: '#9ca3af' }}
              />
              <Area
                type="monotone"
                dataKey="requests"
                stroke="#7C3AED"
                strokeWidth={2}
                fill="url(#requestsGradient)"
              />
              <Area
                type="monotone"
                dataKey="attacks"
                stroke="#C4B5FD"
                strokeWidth={2}
                fill="url(#attacksGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Row 2: Response Time & Top Endpoints */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <ChartCard title="Response Time Distribution" height="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={responseTimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis
                  dataKey="range"
                  stroke="#6b7280"
                  style={{ fontSize: '11px', fontFamily: 'monospace' }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis stroke="#6b7280" style={{ fontSize: '11px', fontFamily: 'monospace' }} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(0, 0, 0, 0.9)',
                    border: '1px solid rgba(124, 58, 237, 0.3)',
                    borderRadius: '0',
                    fontFamily: 'monospace',
                    fontSize: '12px',
                    backdropFilter: 'blur(10px)',
                  }}
                  labelStyle={{ color: '#9ca3af' }}
                />
                <Bar dataKey="count" fill="#7C3AED" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Top Endpoints by Volume" height="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topEndpointsData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis
                  type="number"
                  stroke="#6b7280"
                  style={{ fontSize: '11px', fontFamily: 'monospace' }}
                />
                <YAxis
                  type="category"
                  dataKey="endpoint"
                  stroke="#6b7280"
                  style={{ fontSize: '10px', fontFamily: 'monospace' }}
                  width={120}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(0, 0, 0, 0.9)',
                    border: '1px solid rgba(124, 58, 237, 0.3)',
                    borderRadius: '0',
                    fontFamily: 'monospace',
                    fontSize: '12px',
                    backdropFilter: 'blur(10px)',
                  }}
                />
                <Bar dataKey="requests" fill="#A78BFA" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Row 3: Request Methods */}
        <ChartCard title="HTTP Request Methods" height="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={methodData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis
                dataKey="method"
                stroke="#6b7280"
                style={{ fontSize: '11px', fontFamily: 'monospace' }}
              />
              <YAxis stroke="#6b7280" style={{ fontSize: '11px', fontFamily: 'monospace' }} />
              <Tooltip
                contentStyle={{
                  background: 'rgba(0, 0, 0, 0.9)',
                  border: '1px solid rgba(124, 58, 237, 0.3)',
                  borderRadius: '0',
                  fontFamily: 'monospace',
                  fontSize: '12px',
                  backdropFilter: 'blur(10px)',
                }}
              />
              <Bar dataKey="count" fill="#7C3AED" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}