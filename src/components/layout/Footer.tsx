import { Link } from 'react-router-dom';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-primary-600 rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <span className="font-semibold text-gray-900">
              Creator Connections
            </span>
          </div>

          <nav className="flex items-center space-x-6">
            <Link
              to="/discover"
              className="text-gray-500 hover:text-gray-700 text-sm transition-colors"
            >
              Discover
            </Link>
            <a
              href="#"
              className="text-gray-500 hover:text-gray-700 text-sm transition-colors"
            >
              About
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-gray-700 text-sm transition-colors"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-gray-700 text-sm transition-colors"
            >
              Terms
            </a>
          </nav>

          <p className="text-gray-400 text-sm">
            &copy; {currentYear} Creator Connections. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
