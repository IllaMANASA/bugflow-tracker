import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import BugForm from '../components/BugForm';
import { Bug } from '../types/Bug';
import { 
  ArrowLeft, Edit, Trash2, User, Calendar, Clock,
  AlertCircle, CheckCircle2, XCircle, Zap, Tag
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function BugDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [bug, setBug] = useState<Bug | null>(null);
  const { user } = useAuth();

  const isReporter = user && bug?.reportedBy?._id === user._id;
  const isAssigned = user && bug?.assignedTo?._id === user._id;
  const isManager = user?.role === 'manager';
  const isAdmin = user?.role === 'admin';

  const canEditOrDelete = isReporter || isAssigned || isManager || isAdmin;

  const canChangeStatus = (status: string) => {
    const tech = ['Open', 'In Progress', 'Fixed','Testing'].includes(status);
    const verify = ['Closed', 'Reopened'].includes(status);
    return (
      (tech && (isAssigned || isManager || isAdmin)) ||
      (verify && (isReporter || isManager || isAdmin))
    );
  };

  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [newStatus, setNewStatus] = useState('');

  const statuses = ['Open', 'In Progress', 'Fixed','Testing', 'Closed'];

  useEffect(() => {
    if (id) {
      fetchBug();
    }
    // eslint-disable-next-line
  }, [id]);

  const fetchBug = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/bugs/${id}`);
      setBug(response.data.bug);
      setNewStatus(response.data.bug.status);
    } catch (error) {
      console.error('Failed to fetch bug:', error);
      toast.error('Failed to load bug details');
      navigate('/bugs');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async () => {
    if (!newStatus || newStatus === bug?.status) return;

    setUpdating(true);
    try {
      await axios.put(`${import.meta.env.VITE_API_URL}/bugs/${id}`, {
        status: newStatus,
        statusComment: `Status changed from ${bug?.status} to ${newStatus}`
      });
      toast.success('Bug status updated successfully!');
      fetchBug();
    } catch (error) {
      console.error('Failed to update bug status:', error);
      toast.error('Failed to update bug status');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this bug? This action cannot be undone.')) {
      return;
    }

    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/bugs/${id}`);
      toast.success('Bug deleted successfully!');
      navigate('/bugs');
    } catch (error) {
      console.error('Failed to delete bug:', error);
      toast.error('Failed to delete bug');
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-100 dark:border-red-700';
      case 'High': return 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900 dark:text-orange-100 dark:border-orange-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-100 dark:border-yellow-700';
      case 'Low': return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-100 dark:border-green-700';
      default: return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100';
      case 'In Progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100';
      case 'Fixed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100';
      case 'Closed': return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Open': return <AlertCircle className="h-4 w-4" />;
      case 'In Progress': return <Clock className="h-4 w-4" />;
      case 'Fixed': return <CheckCircle2 className="h-4 w-4" />;
      case 'Closed': return <XCircle className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!bug) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Bug not found</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">The bug you're looking for doesn't exist.</p>
          <Link
            to="/bugs"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Bugs
          </Link>
        </div>
      </div>
    );
  }

  if (editing) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <Link
              to={`/bugs/${id}`}
              className="inline-flex items-center text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Bug Details
            </Link>
          </div>
          <BugForm 
            bugId={id} 
            onCancel={() => {
              setEditing(false);
              fetchBug();
            }} 
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <Link
            to="/bugs"
            className="inline-flex items-center text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to All Bugs
          </Link>

          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{bug.title}</h1>
              <div className="flex items-center space-x-2 mb-4">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(bug.status)}`}>
                  {getStatusIcon(bug.status)}
                  <span className="ml-1">{bug.status}</span>
                </span>

                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getSeverityColor(bug.severity)}`}>
                  {bug.severity === 'Critical' && <Zap className="h-3 w-3 mr-1" />}
                  {bug.severity}
                </span>

                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100">
                  {bug.category}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {canEditOrDelete && (
                <>
                  <button
                    onClick={() => setEditing(true)}
                    className="inline-flex items-center px-3 py-2 border border-gray-300 dark:border-gray-700 shadow-sm text-sm font-medium rounded-md text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </button>
                  <button
                    onClick={handleDelete}
                    className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Description</h2>
              <p className="text-gray-700 dark:text-gray-200 whitespace-pre-wrap leading-relaxed">{bug.description}</p>
            </div>

            {/* Status Update */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Update Status</h2>
              <div className="flex items-center space-x-4">
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                >
                  {statuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
                {canChangeStatus(newStatus) && (
                  <button
                    onClick={handleStatusUpdate}
                    disabled={updating || newStatus === bug.status}
                    className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                  >
                    {updating ? 'Updating...' : 'Update Status'}
                  </button>
                )}
              </div>
            </div>

            {/* Status History */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Status Timeline</h2>
              <div className="space-y-4">
                {bug.statusHistory?.map((entry, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className={`p-2 rounded-full ${getStatusColor(entry.status)}`}>
                      {getStatusIcon(entry.status)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{entry.status}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          by {entry.changedBy.name}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {new Date(entry.timestamp).toLocaleString()}
                      </div>
                      {entry.comment && (
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{entry.comment}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Bug Info */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Bug Information</h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <User className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Reported by</p>
                    <p className="font-medium text-gray-900 dark:text-white">{bug.reportedBy.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{bug.reportedBy.email}</p>
                  </div>
                </div>

                {bug.assignedTo && (
                  <div className="flex items-center space-x-3">
                    <User className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Assigned to</p>
                      <p className="font-medium text-gray-900 dark:text-white">{bug.assignedTo.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{bug.assignedTo.email}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Created</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {new Date(bug.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Last updated</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {new Date(bug.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tags */}
            {bug.tags && bug.tags.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                  <Tag className="h-5 w-5 mr-2" />
                  Tags
                </h2>
                <div className="flex flex-wrap gap-2">
                  {bug.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
