import Link from 'next/link';
import { ExclamationTriangleIcon, HomeIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

// eslint-disable-next-line import/no-default-export
export default function GuidelineNotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-sm rounded-lg sm:px-10">
          <div className="text-center">
            <ExclamationTriangleIcon className="mx-auto h-16 w-16 text-yellow-400" />
            <h1 className="mt-4 text-2xl font-bold text-gray-900">
              Guideline Not Found
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              The clinical guideline you&apos;re looking for doesn&apos;t exist or may have been moved.
            </p>
          </div>

          <div className="mt-8 space-y-4">
            <Link
              href="/"
              className="w-full flex justify-center items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              <HomeIcon className="w-4 h-4 mr-2" />
              Back to Guidelines Index
            </Link>
            
            <div className="text-center">
              <p className="text-xs text-gray-500">
                If you believe this is an error, please contact support.
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-gray-200 pt-6">
            <div className="text-center">
              <h3 className="text-sm font-medium text-gray-900 mb-3">
                Available Guidelines
              </h3>
              <div className="space-y-2">
                <Link
                  href="/guidelines/febrile-child"
                  className="inline-flex items-center text-sm text-blue-600 hover:text-blue-500 transition-colors"
                >
                  <DocumentTextIcon className="w-4 h-4 mr-1" />
                  Febrile Child Assessment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}