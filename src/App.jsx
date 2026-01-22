import React, { useState } from 'react';
import { BarChart3, Filter, Calendar, TrendingUp, Users, Eye } from 'lucide-react';

const App = () => {
  const [filters, setFilters] = useState({
    dateRange: '30d',
    metric: 'pageviews',
    segment: 'all'
  });

  const metrics = [
    { label: 'Page Views', value: '1.2M', change: '+12.5%', trend: 'up' },
    { label: 'Unique Visitors', value: '456K', change: '+8.2%', trend: 'up' },
    { label: 'Avg. Session', value: '4m 32s', change: '-2.1%', trend: 'down' },
    { label: 'Bounce Rate', value: '42.3%', change: '-5.4%', trend: 'up' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-cyan-900/20 to-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/50">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white">AnalyticsFilterPro</h1>
                <p className="text-cyan-400 text-sm">Advanced Analytics Dashboard</p>
              </div>
            </div>
          </div>
        </header>

        <div className="bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50 mb-8">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-gray-400" />
              <select className="bg-gray-700/50 text-white rounded-lg px-4 py-2 outline-none border border-gray-600 focus:border-cyan-500">
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select className="bg-gray-700/50 text-white rounded-lg px-4 py-2 outline-none border border-gray-600 focus:border-cyan-500">
                <option value="all">All Segments</option>
                <option value="mobile">Mobile</option>
                <option value="desktop">Desktop</option>
              </select>
            </div>
            <button className="ml-auto px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all">
              Apply Filters
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, i) => (
            <div key={i} className="bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/30">
              <div className="flex items-center justify-between mb-4">
                <p className="text-gray-400 text-sm">{metric.label}</p>
                <span className={`text-sm font-semibold ${metric.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                  {metric.change}
                </span>
              </div>
              <h3 className="text-3xl font-bold text-white">{metric.value}</h3>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
            <h3 className="text-lg font-bold text-white mb-4">Traffic Sources</h3>
            <div className="space-y-3">
              {[
                { source: 'Direct', percentage: 45, color: 'cyan' },
                { source: 'Organic Search', percentage: 30, color: 'green' },
                { source: 'Social Media', percentage: 15, color: 'purple' },
                { source: 'Referral', percentage: 10, color: 'yellow' }
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-300 text-sm">{item.source}</span>
                    <span className="text-white font-semibold">{item.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className={`bg-${item.color}-500 h-2 rounded-full transition-all`} style={{ width: `${item.percentage}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
            <h3 className="text-lg font-bold text-white mb-4">Top Pages</h3>
            <div className="space-y-3">
              {[
                { page: '/home', views: '125K', bounce: '32%' },
                { page: '/products', views: '98K', bounce: '28%' },
                { page: '/about', views: '67K', bounce: '45%' },
                { page: '/contact', views: '45K', bounce: '52%' }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-all">
                  <div>
                    <p className="text-white font-medium">{item.page}</p>
                    <p className="text-gray-400 text-sm">{item.views} views</p>
                  </div>
                  <span className="text-gray-300 text-sm">{item.bounce} bounce</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
