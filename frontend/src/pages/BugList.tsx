import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import {
  Plus,
  Circle,
  Clock3,
  CheckCircle,
  Loader2,
  XCircle
} from 'lucide-react';
import { Bug } from '../types/Bug';

export default function BugBoard() {
  const [bugs, setBugs] = useState<Bug[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const statuses = ['Open', 'In Progress', 'Fixed', 'Testing', 'Closed'];

  const statusIcons: { [key: string]: JSX.Element } = {
    Open: <Circle className="h-4 w-4 mr-1 text-blue-500" />,
    'In Progress': <Clock3 className="h-4 w-4 mr-1 text-yellow-500" />,
    Fixed: <CheckCircle className="h-4 w-4 mr-1 text-green-500" />,
    Testing: <Loader2 className="h-4 w-4 mr-1 text-purple-500" />,
    Closed: <XCircle className="h-4 w-4 mr-1 text-gray-500" />
  };

  useEffect(() => {
    const fetchBugs = async () => {
      setLoading(true);
      try {
        // fetch all bugs
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/bugs`);
        setBugs(response.data.bugs);
      } catch (error) {
        console.error('Failed to fetch bugs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBugs();
  }, []);

  if (loading && bugs.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Bug Board</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              Manage and track all reported bugs ({bugs.length} total)
            </p>
          </div>
          <Link
            to="/bugs/new"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Bug
          </Link>
        </div>

        {/* Kanban Board */}
        <div className="overflow-x-auto">
          <div className="flex space-x-6 min-w-[1000px]">
            {statuses.map(status => (
              <div
                key={status}
                className="w-64 flex-shrink-0 bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-4"
              >
                <h3 className="text-md font-bold mb-3 inline-flex items-center">
                  {statusIcons[status]}
                  {status}
                </h3>
                <div className="space-y-4">
                  {bugs
                    .filter(bug => bug.status === status)
                    .map(bug => (
                      <div
                        key={bug._id}
                        onClick={() => navigate(`/bugs/${bug._id}`)}
                        className="cursor-pointer p-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm hover:bg-gray-100 dark:hover:bg-gray-800"
                      >
                        <p className="text-sm font-semibold">{bug.title}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{bug.category}</p>
                      </div>
                    ))}
                    
                </div>
              </div>
              
            ))}
            
          </div>
          
        </div>

      </div>
    </div>
  );
}
