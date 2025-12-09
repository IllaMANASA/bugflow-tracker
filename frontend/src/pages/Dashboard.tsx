import { useState, useEffect } from 'react';
import axios from 'axios';
import DashboardStats from '../components/DashboardStats';
import BugCharts from '../components/BugCharts';
import BugCard from '../components/BugCard';
import { Plus, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Bug } from '../types/Bug';

interface BugStats {
  statusStats: Array<{ _id: string; count: number }>;
  categoryStats: Array<{ _id: string; count: number }>;
  severityStats: Array<{ _id: string; count: number }>;
  summary: {
    total: number;
    open: number;
    inProgress: number;
    fixed: number;
  };
}


export default function Dashboard() {
  const [stats, setStats] = useState<BugStats | null>(null);
  const [recentBugs, setRecentBugs] = useState<Bug[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsResponse, bugsResponse] = await Promise.all([
        axios.get(`${import.meta.env.VITE_API_URL}/bugs/stats`),
        axios.get(`${import.meta.env.VITE_API_URL}/bugs?limit=6`)
      ]);

      setStats(statsResponse.data);
      setRecentBugs(bugsResponse.data.bugs);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 text-gray-900 dark:text-white">        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                Welcome back! Here's what's happening with your bugs.
              </p>
            </div>

            <Link
              to="/bugs/new"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Bug
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        {stats && <DashboardStats stats={stats} />}

        {/* Charts */}
        {stats && <BugCharts stats={stats} />}

        {/* Recent Bugs */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Bugs</h2>
            <Link
              to="/bugs"
              className="text-blue-600 hover:text-blue-500 font-medium text-sm transition-colors"
            >
              View all bugs →
            </Link>
          </div>

          {recentBugs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentBugs.map((bug) => (
                <BugCard key={bug._id} bug={bug} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="bg-gray-100 rounded-full p-3 w-16 h-16 mx-auto mb-4">
                <Filter className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No bugs found</h3>
              <p className="text-gray-600 mb-4">Get started by creating your first bug report.</p>
              <Link
                to="/bugs/new"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Bug
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}