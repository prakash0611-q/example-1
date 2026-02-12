import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Visualizations = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🎯 Fetch dataset from backend
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/dashboard/data"
      );
      setData(res.data);
    } catch (error) {
      console.error("Error fetching visualization data:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🎨 Risk Pie Data
  const riskCounts = [
    {
      name: "High",
      value: data.filter((d) => d.risk_level === "High").length,
      color: "#ef4444",
    },
    {
      name: "Medium",
      value: data.filter((d) => d.risk_level === "Medium").length,
      color: "#f59e0b",
    },
    {
      name: "Low",
      value: data.filter((d) => d.risk_level === "Low").length,
      color: "#10b981",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin h-14 w-14 border-b-2 border-chroma-600 rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-20">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-chroma-900">
          Environmental Data Visualizations
        </h1>
        <p className="text-gray-600 mt-2">
          AI-powered contamination & health analytics
        </p>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Line Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-xl border">
          <h2 className="text-xl font-semibold mb-4">
            Heavy Metal Trend
          </h2>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="location" />
                <YAxis />
                <Tooltip />
                <Legend />

                <Line
                  type="monotone"
                  dataKey="chromium"
                  stroke="#0ea5e9"
                />
                <Line
                  type="monotone"
                  dataKey="lead"
                  stroke="#f59e0b"
                />
                <Line
                  type="monotone"
                  dataKey="arsenic"
                  stroke="#10b981"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-xl border">
          <h2 className="text-xl font-semibold mb-4">
            Health Case Comparison
          </h2>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="location" />
                <YAxis />
                <Tooltip />
                <Legend />

                <Bar
                  dataKey="kidney_cases"
                  fill="#ef4444"
                />
                <Bar
                  dataKey="cancer_cases"
                  fill="#8b5cf6"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-xl border">
          <h2 className="text-xl font-semibold mb-4">
            Risk Distribution
          </h2>

          <div className="h-80 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskCounts}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={110}
                  label
                >
                  {riskCounts.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={entry.color}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Score Bar */}
        <div className="bg-white p-6 rounded-2xl shadow-xl border">
          <h2 className="text-xl font-semibold mb-4">
            Risk Score by Location
          </h2>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="location" />
                <YAxis />
                <Tooltip />
                <Legend />

                <Bar
                  dataKey="risk_score"
                  fill="#0ea5e9"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Visualizations;
