import MetricCard from '../MetricCard';

export default function MetricCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6 bg-background">
      <MetricCard 
        label="Total Attacks" 
        value="1,520" 
        trend="+10%"
        color="blue"
        subtitle="+150"
      />
      <MetricCard 
        label="Blocked" 
        value="101" 
        trend="+8%"
        color="red"
        subtitle="+8"
      />
      <MetricCard 
        label="Suspicious" 
        value="326" 
        trend="+17%"
        color="amber"
        subtitle="+48"
      />
      <MetricCard 
        label="Security Score" 
        value="99%" 
        trend="+2%"
        color="green"
      />
    </div>
  );
}
