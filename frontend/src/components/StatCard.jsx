import React from "react";
import { motion } from "framer-motion";

const StatCard = ({ title, value, icon, trend, color, description }) => {
  const colors = {
    blue: "from-blue-500 to-blue-600",
    red: "from-red-500 to-red-600",
    green: "from-green-500 to-green-600",
    purple: "from-purple-500 to-purple-600",
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`bg-gradient-to-r ${colors[color]} text-white rounded-2xl p-6 shadow-xl`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm opacity-80">{title}</p>
          <h2 className="text-2xl font-bold">{value}</h2>
          <p className="text-xs opacity-70 mt-1">{description}</p>
        </div>
        <div className="text-white opacity-90">{icon}</div>
      </div>

      <div className="mt-4 text-sm font-medium">
        Trend: {trend}
      </div>
    </motion.div>
  );
};

export default StatCard;
