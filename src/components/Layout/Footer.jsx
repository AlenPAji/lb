import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-black to-gray-900 border-t border-gray-800 mt-auto">
      <div className="container mx-auto px-4 py-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green to-dark-green rounded-lg flex items-center justify-center">
                <span className="text-black text-xl font-bold">📚</span>
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-green to-white bg-clip-text text-transparent">
                  LibraryMS
                </h3>
                <p className="text-xs text-gray-400">Modern Library Management</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm max-w-md">
              A comprehensive library management system designed for modern educational institutions. 
              Streamline book management, user registration, and borrowing processes with ease.
            </p>
            <div className="flex space-x-4 mt-4">
              <button className="text-gray-400 hover:text-green transition-colors">
                <span className="text-xl">📧</span>
              </button>
              <button className="text-gray-400 hover:text-green transition-colors">
                <span className="text-xl">🐦</span>
              </button>
              <button className="text-gray-400 hover:text-green transition-colors">
                <span className="text-xl">📱</span>
              </button>
              <button className="text-gray-400 hover:text-green transition-colors">
                <span className="text-xl">💼</span>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button className="text-gray-400 hover:text-green transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button className="text-gray-400 hover:text-green transition-colors">
                  Contact Support
                </button>
              </li>
              <li>
                <button className="text-gray-400 hover:text-green transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button className="text-gray-400 hover:text-green transition-colors">
                  Terms of Service
                </button>
              </li>
              <li>
                <button className="text-gray-400 hover:text-green transition-colors">
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* System Status */}
          <div>
            <h4 className="text-white font-semibold mb-3">System Status</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Server Status</span>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green rounded-full"></div>
                  <span className="text-green text-xs">Online</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Database</span>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green rounded-full"></div>
                  <span className="text-green text-xs">Connected</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">API Status</span>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green rounded-full"></div>
                  <span className="text-green text-xs">Operational</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Last Update</span>
                <span className="text-gray-300 text-xs">2 min ago</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © {currentYear} LibraryMS. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Built with ❤️ using React & Vite
              </p>
            </div>

            {/* Tech Stack */}
            <div className="flex items-center space-x-4 text-xs text-gray-500">
              <div className="flex items-center space-x-1">
                <span>⚡</span>
                <span>Vite</span>
              </div>
              <div className="flex items-center space-x-1">
                <span>⚛️</span>
                <span>React</span>
              </div>
              <div className="flex items-center space-x-1">
                <span>🎨</span>
                <span>CSS3</span>
              </div>
              <div className="flex items-center space-x-1">
                <span>📱</span>
                <span>Responsive</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;