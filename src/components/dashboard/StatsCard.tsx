import { FiTrendingUp, FiCheck, FiX, FiClock } from "react-icons/fi";

interface StatsCardProps {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  change?: string;
  color: "blue" | "green" | "red" | "orange";
}

export default function StatsCard({ icon, label, value, change, color }: StatsCardProps) {
  const colorClasses = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    red: "bg-red-50 text-red-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          {icon}
        </div>
        {change && (
          <div className="flex items-center gap-1 text-sm text-green-600 bg-green-50 px-2 py-1 rounded">
            <FiTrendingUp size={14} />
            {change}
          </div>
        )}
      </div>
      <p className="text-sm text-neutral-600 mb-1">{label}</p>
      <p className="text-3xl font-bold text-neutral-900">{value}</p>
    </div>
  );
}
