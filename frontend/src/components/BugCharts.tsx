import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface ChartsProps {
  stats: {
    statusStats: Array<{ _id: string; count: number }>;
    categoryStats: Array<{ _id: string; count: number }>;
    severityStats: Array<{ _id: string; count: number }>;
  };
}

export default function BugCharts({ stats }: ChartsProps) {
  const { statusStats, categoryStats, severityStats } = stats;

  const statusData = {
    labels: statusStats.map(item => item._id),
    datasets: [
      {
        data: statusStats.map(item => item.count),
        backgroundColor: ['#EF4444', '#F59E0B', '#10B981', '#6B7280'],
        borderWidth: 2,
        borderColor: '#fff',
      },
    ],
  };

  const categoryData = {
    labels: categoryStats.map(item => item._id),
    datasets: [
      {
        label: 'Number of Bugs',
        data: categoryStats.map(item => item.count),
        backgroundColor: [
          '#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B',
          '#10B981', '#06B6D4', '#84CC16', '#F97316',
        ],
        borderColor: [
          '#2563EB', '#7C3AED', '#DB2777', '#D97706',
          '#059669', '#0891B2', '#65A30D', '#EA580C',
        ],
        borderWidth: 1,
      },
    ],
  };

  const severityData = {
    labels: severityStats.map(item => item._id),
    datasets: [
      {
        label: 'Number of Bugs',
        data: severityStats.map(item => item.count),
        backgroundColor: ['#10B981', '#F59E0B', '#F97316', '#EF4444'],
        borderColor: ['#059669', '#D97706', '#EA580C', '#DC2626'],
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#fff' 
        }
      },
    },
  };

  const pieOptions = {
    ...chartOptions,
    plugins: {
      ...chartOptions.plugins,
      legend: {
        position: 'bottom' as const,
        labels: {
          color: '#fff'
        }
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      {/* Status Pie */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Bug Status Distribution</h2>
        <div className="h-64">
          <Pie data={statusData} options={pieOptions} />
        </div>
      </div>

      {/* Category Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Bugs by Category</h2>
        <div className="h-64">
          <Bar data={categoryData} options={chartOptions} />
        </div>
      </div>

      {/* Severity Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Bugs by Severity</h3>
        <div className="h-64">
          <Bar data={severityData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
}
