import { Link } from 'react-router-dom';
import { 
  Calendar, 
  User, 
  AlertCircle, 
  Clock, 
  CheckCircle2,
  XCircle,
  Zap,
  MessageSquare
} from 'lucide-react';
import { Bug } from '../types/Bug';

interface BugCardProps {
  bug: Bug;
}

export default function BugCard({ bug }: BugCardProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-700 dark:text-red-100 dark:border-red-600';
      case 'High': return 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-700 dark:text-orange-100 dark:border-orange-600';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-700 dark:text-yellow-100 dark:border-yellow-600';
      case 'Low': return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-700 dark:text-green-100 dark:border-green-600';
      default: return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open': return 'bg-red-100 text-red-800 dark:bg-red-700 dark:text-red-100';
      case 'In Progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-700 dark:text-blue-100';
      case 'Fixed': return 'bg-green-100 text-green-800 dark:bg-green-700 dark:text-green-100';
      case 'Closed': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    const baseClass = "h-4 w-4 text-gray-600 dark:text-gray-300";
    switch (status) {
      case 'Open': return <AlertCircle className={baseClass} />;
      case 'In Progress': return <Clock className={baseClass} />;
      case 'Fixed': return <CheckCircle2 className={baseClass} />;
      case 'Closed': return <XCircle className={baseClass} />;
      default: return <AlertCircle className={baseClass} />;
    }
  };

  const getSeverityIcon = (severity: string) => {
    const baseClass = "h-4 w-4 text-gray-600 dark:text-gray-300";
    switch (severity) {
      case 'Critical': return <Zap className={baseClass} />;
      case 'High': return <AlertCircle className={baseClass} />;
      default: return null;
    }
  };

  return (
    <Link
      to={`/bugs/${bug._id}`}
      className="block bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 
                 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 p-6"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-gray-900 dark:text-gray-100 hover:text-blue-600 transition-colors">
            {bug.title}
          </span>

          {bug.confidential && (
            <span className="text-xs font-semibold bg-red-100 text-red-700 px-2 py-0.5 rounded-full border border-red-200 dark:bg-red-700 dark:text-red-100 dark:border-red-600">
              Confidential
            </span>
          )}
        </div>
      </div>

      {/* Status and Severity */}
      <div className="flex items-center space-x-2 mb-4">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(bug.status)}`}>
          {getStatusIcon(bug.status)}
          <span className="ml-1">{bug.status}</span>
        </span>

        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getSeverityColor(bug.severity)}`}>
          {getSeverityIcon(bug.severity)}
          <span className="ml-1">{bug.severity}</span>
        </span>

        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-700 dark:text-purple-100">
          {bug.category}
        </span>
      </div>

      {/* Assignment and Reporter */}
      <div className="space-y-2 mb-4 min-h-[44px]">  
        <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
          <User className="h-4 w-4 mr-2 text-gray-600 dark:text-gray-300" />
          <span>Reported by: <span className="font-medium">{bug.reportedBy.name}</span></span>
        </div>

        <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
          <User className="h-4 w-4 mr-2 text-gray-600 dark:text-gray-300" />
          {bug.assignedTo ? (
            <span>Assigned to: <span className="font-medium">{bug.assignedTo.name}</span></span>
          ) : (
            <span className="text-gray-500 dark:text-gray-400 italic">Not assigned</span>
          )}
        </div>
      </div>

      {/* Dates + Last Activity */}
      <div className="pt-4 border-t border-gray-100 dark:border-gray-700 space-y-2 text-xs text-gray-600 dark:text-gray-400">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Calendar className="h-3 w-3 mr-1 text-gray-600 dark:text-gray-300" />
            <span>Created: {new Date(bug.createdAt).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center">
            <Clock className="h-3 w-3 mr-1 text-gray-600 dark:text-gray-300" />
            <span>Updated: {new Date(bug.updatedAt).toLocaleDateString()}</span>
          </div>
        </div>

        <div className="flex items-center">
          <MessageSquare className="h-3 w-3 mr-1 text-gray-600 dark:text-gray-300" />
          <span>
            Last activity: Status <span className="font-medium">{bug.status}</span> on{" "}
            {new Date(bug.updatedAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </Link>
  );
}
