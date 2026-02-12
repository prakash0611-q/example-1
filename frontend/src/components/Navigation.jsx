import { Link } from "react-router-dom";
import { Shield } from "lucide-react";

export default function Navigation() {
  return (
    <nav className="bg-white shadow-lg border-b border-chroma-100">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="flex items-center text-xl font-bold text-chroma-900">
          <Shield className="mr-2" /> ChromaShield AI
        </h1>

        <div className="space-x-6">
          <Link to="/">Dashboard</Link>
          <Link to="/upload">Upload</Link>
          <Link to="/predict">Predict</Link>
          <Link to="/visualize">Visualize</Link>
          <Link to="/alerts">Alerts</Link>
        </div>

      </div>
    </nav>
  );
}
