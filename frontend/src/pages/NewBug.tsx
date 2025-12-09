import { Link } from 'react-router-dom';
// import { lazy } from 'react';

import BugForm from '../components/BugForm';
import { ArrowLeft } from 'lucide-react';

export default function NewBug() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link
            to="/bugs"
            className="inline-flex items-center text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to All Bugs
          </Link>
        </div>
        <BugForm />
      </div>
    </div>
  );
}
