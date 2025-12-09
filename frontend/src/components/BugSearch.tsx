import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter } from 'lucide-react';
import BugCard from '../components/BugCard';
import { Bug } from '../types/Bug';

export default function BugSearch() {
  const [bugs, setBugs] = useState<Bug[]>([]);
  const [filters, setFilters] = useState({ status: '', category: '', severity: '', search: '' });
  const [loading, setLoading] = useState(true);

  const categories = ['UI/UX', 'Backend', 'Database', 'Authentication', 'Performance', 'Security', 'API', 'Other'];
  const severities = ['Low', 'Medium', 'High', 'Critical'];
  const statuses = ['Open', 'In Progress', 'Fixed', 'Testing', 'Closed'];

  useEffect(() => {
    fetchBugs();
  }, [filters]);

  const fetchBugs = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => value && params.append(key, value));
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/bugs?${params}`);
      setBugs(res.data.bugs);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key: keyof typeof filters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white p-6">
      <h1 className="text-2xl font-bold mb-4 flex items-center">
        <Filter className="h-6 w-6 mr-2" />
        Search & Filters
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {/* Status */}
        <div>
          <label className="block text-sm font-medium mb-2">Status</label>
          <select
            value={filters.status}
            onChange={e => handleFilterChange('status', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-900 rounded-md"
          >
            <option value="">All Statuses</option>
            {statuses.map(status => <option key={status} value={status}>{status}</option>)}
          </select>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium mb-2">Category</label>
          <select
            value={filters.category}
            onChange={e => handleFilterChange('category', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-900 rounded-md"
          >
            <option value="">All Categories</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>

        {/* Severity */}
        <div>
          <label className="block text-sm font-medium mb-2">Severity</label>
          <select
            value={filters.severity}
            onChange={e => handleFilterChange('severity', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-900 rounded-md"
          >
            <option value="">All Severities</option>
            {severities.map(sev => <option key={sev} value={sev}>{sev}</option>)}
          </select>
        </div>

        {/* Search */}
        <div>
          <label className="block text-sm font-medium mb-2">Search</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              value={filters.search}
              onChange={e => handleFilterChange('search', e.target.value)}
              placeholder="Search bugs..."
              className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-900 rounded-md"
            />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bugs.map(bug => <BugCard key={bug._id} bug={bug} />)}
        </div>
      )}
    </div>
  );
}
