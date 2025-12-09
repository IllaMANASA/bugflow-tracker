import { AlertCircle, Clock, CheckCircle2, TrendingUp } from 'lucide-react';

interface StatsProps {
  stats: {
    summary: {
      total: number;
      open: number;
      inProgress: number;
      fixed: number;
    };
  };
}

export default function DashboardStats({ stats }: StatsProps) {
  const { summary } = stats || {};
  const {
    total = 0,
    open = 0,
    inProgress = 0,
    fixed = 0
  } = summary || {};

  const statCards = [
    {
      title: 'Total Bugs',
      value: total,
      icon: TrendingUp,
      color: 'bg-gradient-to-r from-blue-500 to-blue-600',
      textColor: 'text-blue-600 dark:text-blue-300',
      bgColor: 'bg-blue-50 dark:bg-blue-900'
    },
    {
      title: 'Open Bugs',
      value: open,
      icon: AlertCircle,
      color: 'bg-gradient-to-r from-red-500 to-red-600',
      textColor: 'text-red-600 dark:text-red-300',
      bgColor: 'bg-red-50 dark:bg-red-900'
    },
    {
      title: 'In Progress',
      value: inProgress,
      icon: Clock,
      color: 'bg-gradient-to-r from-yellow-500 to-yellow-600',
      textColor: 'text-yellow-600 dark:text-yellow-300',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900'
    },
    {
      title: 'Fixed Bugs',
      value: fixed,
      icon: CheckCircle2,
      color: 'bg-gradient-to-r from-green-500 to-green-600',
      textColor: 'text-green-600 dark:text-green-300',
      bgColor: 'bg-green-50 dark:bg-green-900'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statCards.map((stat, index) => (
        <div 
          key={index}
          className="bg-white dark:bg-gray-900 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-shadow duration-200"
        >
          <div className="p-6">
            <div className="flex items-center">
              <div className={`${stat.bgColor} rounded-lg p-3`}>
                <stat.icon className={`h-6 w-6 ${stat.textColor}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stat.value}</p>
              </div>
            </div>
          </div>
          <div className={`h-1 ${stat.color}`}></div>
        </div>
      ))}
    </div>
  );
}
