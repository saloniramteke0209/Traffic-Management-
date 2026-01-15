import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import RouteInput from "./components/RouteInput";
import RouteMapView from "./components/RouteMapView";
import IssueBox from "./components/IssueBox";

function RoutePage({ user, onLogout }) {
  const [routeData, setRouteData] = useState(null);
  const [distance, setDistance] = useState(null);
  const navigate = useNavigate();

  const handleRouteData = (data) => {
    setRouteData(data);
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distanceValue = R * c;
    setDistance(distanceValue.toFixed(2));
  };

  return (
    <div className="min-h-screen relative">
      {/* Background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-10"
        style={{
          backgroundImage:
            'url(https://plus.unsplash.com/premium_photo-1661875371684-2e579931d559?q=80&w=1333&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 via-gray-900/50 to-gray-900/70" />
      </div>

      {/* Header */}
      <header className="relative z-10 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="icon-dashboard text-white text-xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Travel Planner</h1>
                <p className="text-sm text-gray-200">Plan your journey with real-time traffic updates</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate("/dashboard")}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <span className="icon-dashboard" />
                <span>Dashboard</span>
              </button>

              <button
                onClick={() => navigate("/issues")}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
              >
                <span>🚨</span>
                <span>Report Issue</span>
              </button>

              <button
                onClick={onLogout}
                className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors flex items-center space-x-2"
              >
                <span className="icon-logout" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm border-gray-100 p-6 space-y-6">

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Route Input Section */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  🗺️ Route Input
                </h2>
                <RouteInput onRouteData={handleRouteData} onDistance={calculateDistance} />
              </div>
            </div>

            {/* Map View Section */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                🗺️ Map View
              </h2>
              <div className="h-96 lg:h-[500px] relative">
                <RouteMapView routeData={routeData} />
              </div>
            </div>

            {/* Issue Box Section */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                🚨 Route Issues
              </h2>
              <IssueBox />
            </div>
          </div>

          {/* Route Summary */}
          {routeData && (
            <div className="mt-6 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Route Summary</h3>
              <p className="text-gray-600">
                Distance: {distance ? `${distance} km` : "Calculating..."}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default RoutePage;
