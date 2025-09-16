import { useState } from "react";
import DataTable from "./components/DataTable";
import ThreeDChart from "./components/SalesVisualization";
import type { SalesData } from "./types/sales";

export default function App() {
  const [salesData, setSalesData] = useState<SalesData[]>([]);

  return (
    <div className="min-h-screen bg-black-50 p-4">
      <h1 className="text-3xl font-bold text-center mb-6">AALLIE Sales Dashboard</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className=" shadow rounded p-4">
          <h2 className="text-xl font-semibold mb-4">Data Entry</h2>
          <DataTable onDataChange={setSalesData} />
        </div>
        <div className=" shadow rounded p-4">
          <h2 className="text-xl font-semibold mb-4">3D Sales Visualization</h2>
          <ThreeDChart data={salesData} />
        </div>
      </div>
    </div>
  );
}
