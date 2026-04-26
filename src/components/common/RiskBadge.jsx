export default function RiskBadge({ risk }) {
  const riskMap = {
    'LOW RISK': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', dot: 'bg-emerald-500' },
    'MEDIUM RISK': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', dot: 'bg-amber-500' },
    'HIGH RISK': { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', dot: 'bg-red-500' },
  };

  const style = riskMap[risk] || riskMap['LOW RISK'];

  return (
    <span className={`badge ${style.bg} ${style.text} border ${style.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot} mr-1.5`}></span>
      {risk}
    </span>
  );
}
