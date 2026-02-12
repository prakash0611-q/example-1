import React, { useState, useEffect } from 'react';
import { 
  Activity, Droplets, HeartPulse, AlertTriangle, 
  MapPin, Users, TrendingDown, Shield
} from 'lucide-react';
import axios from 'axios';
import { 
  LineChart, Line, AreaChart, Area, 
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import RiskMap from '../components/RiskMap';
import StatCard from '../components/StatCard';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get('/api/dashboard/summary');
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Sample elegant data for charts
  const contaminationTrend = [
    { month: 'Jan', chromium: 4.2, lead: 1.2, arsenic: 0.8 },
    { month: 'Feb', chromium: 3.8, lead: 1.1, arsenic: 0.7 },
    { month: 'Mar', chromium: 3.5, lead: 1.0, arsenic: 0.6 },
    { month: 'Apr', chromium: 3.2, lead: 0.9, arsenic: 0.5 },
    { month: 'May', chromium: 2.9, lead: 0.8, arsenic: 0.4 },
    { month: 'Jun', chromium: 2.7, lead: 0.7, arsenic: 0.3 },
  ];

  const riskDistribution = [
    { name: 'High Risk', value: 15, color: '#ef4444' },
    { name: 'Medium Risk', value: 35, color: '#f59e0b' },
    { name: 'Low Risk', value: 50, color: '#10b981' },
  ];

  const healthMetrics = [
    { location: 'Ranipet', kidney_cases: 124, cancer_cases: 45, risk_score: 8.7 },
    { location: 'Vellore', kidney_cases: 89, cancer_cases: 32, risk_score: 7.2 },
    { location: 'Katpadi', kidney_cases: 67, cancer_cases: 28, risk_score: 6.8 },
    { location: 'Arcot', kidney_cases: 45, cancer_cases: 19, risk_score: 5.4 },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-chroma-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Elegant Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-chroma-900 mb-4">
          ChromaShield <span className="text-toxin-600">AI</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          AI-Powered Environmental Health Intelligence Platform for the Ranipet-Vellore Region
        </p>
        <div className="mt-6 flex justify-center space-x-4">
          <span className="px-4 py-2 bg-chroma-100 text-chroma-800 rounded-full text-sm font-medium">
            Real-time Monitoring
          </span>
          <span className="px-4 py-2 bg-toxin-100 text-toxin-800 rounded-full text-sm font-medium">
            Predictive Analytics
          </span>
          <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
            Health Risk Intelligence
          </span>
        </div>
      </div>

      {/* Stat Cards Grid - Extraordinary Design */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Affected Population"
          value={dashboardData?.affected_population || "45,230"}
          icon={<Users className="h-6 w-6" />}
          trend="+2.3%"
          color="blue"
          description="Individuals in risk zones"
        />
        <StatCard
          title="High Risk Zones"
          value={dashboardData?.high_risk_zones || "12"}
          icon={<AlertTriangle className="h-6 w-6" />}
          trend="-1"
          color="red"
          description="Critical contamination areas"
        />
        <StatCard
          title="Avg Chromium Level"
          value={dashboardData?.avg_chromium_level || "3.2 mg/L"}
          icon={<Droplets className="h-6 w-6" />}
          trend="-0.4 mg/L"
          color="green"
          description="Below safety threshold"
        />
        <StatCard
          title="System Health"
          value={dashboardData?.system_health?.api || "Optimal"}
          icon={<Shield className="h-6 w-6" />}
          trend="99.98%"
          color="purple"
          description="Platform uptime"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-8">
          {/* Contamination Trend Chart */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-chroma-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Contamination Trend</h3>
                <p className="text-gray-500">Monthly average levels (mg/L)</p>
              </div>
              <TrendingDown className="h-8 w-8 text-green-500" />
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={contaminationTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip 
                    contentStyle={{ 
                      borderRadius: '8px', 
                      border: '1px solid #e5e7eb',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }}
                  />
                  <Legend />
                  <Area type="monotone" dataKey="chromium" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.2} />
                  <Area type="monotone" dataKey="lead" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.2} />
                  <Area type="monotone" dataKey="arsenic" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Risk Distribution */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-chroma-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Risk Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={riskDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {riskDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* Interactive Risk Map */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-chroma-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Geo-Spatial Risk Map</h3>
                <p className="text-gray-500">Ranipet-Vellore Region Hotspots</p>
              </div>
              <MapPin className="h-8 w-8 text-chroma-600" />
            </div>
            <div className="h-96 rounded-xl overflow-hidden border border-gray-200">
              <RiskMap />
            </div>
          </div>

          {/* Health Metrics Table */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-chroma-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Health Impact Metrics</h3>
                <p className="text-gray-500">By location (last 12 months)</p>
              </div>
              <HeartPulse className="h-8 w-8 text-red-500" />
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Location
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Kidney Cases
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Cancer Cases
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Risk Score
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {healthMetrics.map((metric, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 whitespace-nowrap font-medium text-gray-900">
                        {metric.location}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="px-3 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                          {metric.kidney_cases}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="px-3 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">
                          {metric.cancer_cases}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-toxin-600 h-2 rounded-full" 
                              style={{ width: `${metric.risk_score * 10}%` }}
                            ></div>
                          </div>
                          <span className="ml-2 text-sm font-medium text-gray-700">
                            {metric.risk_score}/10
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Alert Panel */}
      <div className="bg-gradient-to-r from-toxin-50 to-chroma-50 rounded-2xl shadow-lg p-6 border border-toxin-200">
        <div className="flex items-center mb-4">
          <Activity className="h-6 w-6 text-toxin-600 mr-3" />
          <h3 className="text-lg font-semibold text-gray-900">Active Alerts</h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-toxin-100">
            <div className="flex items-center">
              <div className="h-2 w-2 bg-red-500 rounded-full mr-3 animate-pulse"></div>
              <span className="font-medium">High chromium detected in Sector 4</span>
            </div>
            <span className="text-sm text-gray-500">2 hours ago</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-toxin-100">
            <div className="flex items-center">
              <div className="h-2 w-2 bg-yellow-500 rounded-full mr-3"></div>
              <span className="font-medium">Groundwater level critical in Block B</span>
            </div>
            <span className="text-sm text-gray-500">5 hours ago</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;