import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Save, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface User {
  _id: string;
  name: string;
  email: string;
}

interface BugFormData {
  title: string;
  description: string;
  category: string;
  severity: string;
  assignedTo: string;
  tags: string;
}

interface BugFormProps {
  bugId?: string;
  onCancel?: () => void;
}

export default function BugForm({ bugId, onCancel }: BugFormProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<BugFormData>({
    title: '',
    description: '',
    category: 'UI/UX',
    severity: 'Medium',
    assignedTo: '',
    tags: ''
  });

  const categories = [
    'UI/UX', 'Backend', 'Database', 'Authentication',
    'Performance', 'Security', 'API', 'Other'
  ];

  const severities = ['Low', 'Medium', 'High', 'Critical'];

  useEffect(() => {
    fetchUsers();
    if (bugId) fetchBug();
  }, [bugId]);

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/users`);
      setUsers(response.data.users);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

  const fetchBug = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/bugs/${bugId}`);
      const bug = response.data.bug;
      setFormData({
        title: bug.title,
        description: bug.description,
        category: bug.category,
        severity: bug.severity,
        assignedTo: bug.assignedTo?._id || '',
        tags: bug.tags?.join(', ') || ''
      });
    } catch (error) {
      console.error('Failed to fetch bug:', error);
      toast.error('Failed to load bug details');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const submitData = {
        ...formData,
        assignedTo: formData.assignedTo || undefined,
        tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()).filter(Boolean) : []
      };

      if (bugId) {
        await axios.put(`${import.meta.env.VITE_API_URL}/bugs/${bugId}`, submitData);
        toast.success('Bug updated successfully!');
      } else {
        await axios.post(`${import.meta.env.VITE_API_URL}/bugs`, submitData);
        toast.success('Bug created successfully!');
      }

      if (onCancel) onCancel();
      else navigate('/bugs');
    } catch (error: any) {
      console.error('Failed to save bug:', error);
      toast.error(error.response?.data?.message || 'Failed to save bug');
    } finally {
      setLoading(false);
    }
  };

  const canAssign = user?.role === 'admin' || user?.role === 'manager';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md text-gray-900 dark:text-white">
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-semibold">
          {bugId ? 'Edit Bug' : 'Create New Bug'}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-2">
            Bug Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            required
            value={formData.title}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-900 rounded-md shadow-sm"
            placeholder="Enter a descriptive title for the bug"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium mb-2">
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={4}
            value={formData.description}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-900 rounded-md shadow-sm"
            placeholder="Describe the bug in detail..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="category" className="block text-sm font-medium mb-2">
              Category *
            </label>
            <select
              id="category"
              name="category"
              required
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-900 rounded-md shadow-sm"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="severity" className="block text-sm font-medium mb-2">
              Severity *
            </label>
            <select
              id="severity"
              name="severity"
              required
              value={formData.severity}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-900 rounded-md shadow-sm"
            >
              {severities.map(severity => (
                <option key={severity} value={severity}>{severity}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="assignedTo" className="block text-sm font-medium mb-2">
            Assign To
          </label>
          <select
            id="assignedTo"
            name="assignedTo"
            value={formData.assignedTo}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-900 rounded-md shadow-sm"
            disabled={!canAssign}
          >
            <option value="">Unassigned</option>
            {users.map(user => (
              <option key={user._id} value={user._id}>
                {user.name} ({user.email})
              </option>
            ))}
          </select>
          {!canAssign && (
            <p className="mt-1 text-xs text-gray-400">
              Only admins and managers can assign bugs.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="tags" className="block text-sm font-medium mb-2">
            Tags
          </label>
          <input
            type="text"
            id="tags"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-900 rounded-md shadow-sm"
            placeholder="Enter tags separated by commas"
          />
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Separate multiple tags with commas (e.g., urgent, frontend, responsive)
          </p>
        </div>

        <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
          <button
            type="button"
            onClick={onCancel || (() => navigate('/bugs'))}
            className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md text-gray-700 dark:text-white bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            <X className="h-4 w-4 mr-2" />
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
          >
            <Save className="h-4 w-4 mr-2" />
            {loading ? 'Saving...' : (bugId ? 'Update Bug' : 'Create Bug')}
          </button>
        </div>
      </form>
    </div>
  );
}
