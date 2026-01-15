import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import IssueReport from './components/IssueReport';
import IssueList from './components/IssueList';

function IssuesPage({ user, onLogout }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('list'); // 'list' or 'report'

  const handleIssueReported = (newIssue) => {
    // Switch to list tab to see the newly reported issue
    setActiveTab('list');
  };

  return (
    <div className="min-h-screen relative">
      {/* Background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-10"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1566491042338-279da4e32e6e?q=80&w=1333&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 via-gray-900/50 to-gray-900/70" />
      </div>

      {/* Header */}
      <header className="relative z-10 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => navigate(-1)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7 7" />
                </svg>
              </button>
              <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl">🚨</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Road Issues</h1>
                <p className="text-sm text-gray-200">Report and track road problems</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <span className="icon-dashboard"></span>
                <span>Dashboard</span>
              </button>

              <button
                onClick={onLogout}
                className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors flex items-center space-x-2"
              >
                <span className="icon-logout"></span>
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20 mb-8">
          <div className="flex border-b border-white/20">
            <button
              onClick={() => setActiveTab('list')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'list'
                  ? 'bg-white/20 text-white border-b-2 border-white'
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <span className="mr-2">📋</span>
              Active Issues
            </button>
            <button
              onClick={() => setActiveTab('report')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'report'
                  ? 'bg-white/20 text-white border-b-2 border-white'
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <span className="mr-2">📝</span>
              Report Issue
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
          {activeTab === 'list' ? (
            <div className="p-6">
              <h2 className="text-xl font-semibold text-white mb-4">🚨 Current Road Issues</h2>
              <p className="text-gray-200 mb-6">
                View and track active road issues reported by users. Issues are updated in real-time.
              </p>
              <IssueList />
            </div>
          ) : (
            <div className="p-6">
              <h2 className="text-xl font-semibold text-white mb-4">📝 Report New Issue</h2>
              <p className="text-gray-200 mb-6">
                Help improve road safety by reporting accidents, construction, traffic jams, and other road issues.
                Your reports will be visible immediately to all users.
              </p>
              <IssueReport onIssueReported={handleIssueReported} />
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
            <div className="text-3xl mb-2">🚗</div>
            <div className="text-2xl font-bold text-red-300">Accidents</div>
            <div className="text-sm text-gray-200">Report immediately</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
            <div className="text-3xl mb-2">🚧</div>
            <div className="text-2xl font-bold text-orange-300">Construction</div>
            <div className="text-sm text-gray-200">Planned work zones</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
            <div className="text-3xl mb-2">🚦</div>
            <div className="text-2xl font-bold text-yellow-300">Traffic Jams</div>
            <div className="text-sm text-gray-200">Real-time updates</div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-white/10 backdrop-blur-md border-t border-white/20 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-200">
            <p>🚨 Helping keep roads safe across India</p>
            <p className="mt-1">© 2024 Smart Traffic Management System</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default IssuesPage;
