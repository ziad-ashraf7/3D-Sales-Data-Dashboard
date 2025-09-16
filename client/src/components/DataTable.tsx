import { useState, useEffect } from "react";
import type { SalesData } from "../types/sales";
import { getSalesData, addSalesData, updateSalesData, deleteSalesData } from "../services/api";

interface Props {
  onDataChange: (data: SalesData[]) => void;
}

export default function DataTable({ onDataChange }: Props) {
  const [rows, setRows] = useState<SalesData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getSalesData();
      setRows(res.data);
      onDataChange(res.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
    setLoading(false);
  };

const handleChange = (
  index: number,
  field: keyof SalesData,
  value: string | number
) => {
  const updatedRows: SalesData[] = [...rows];
  // force correct type assignment
  updatedRows[index] = {
    ...updatedRows[index],
    [field]: typeof updatedRows[index][field] === "number" ? Number(value) : (value as string),
  };
  setRows(updatedRows);
};

  const handleAddRow = () => {
    setRows([
      ...rows,
      {
        product_name: "",
        q1_sales: 0,
        q2_sales: 0,
        q3_sales: 0,
        q4_sales: 0,
        target: 0,
      },
    ]);
  };

  const handleSaveRow = async (row: SalesData) => {
    try {
      if (row.id) {
        await updateSalesData(row.id, row);
      } else {
        await addSalesData(row);
      }
      fetchData();
    } catch (err) {
      console.error("Error saving row:", err);
    }
  };

  const handleDeleteRow = async (id?: number) => {
    if (!id) {
      setRows(rows.filter((row) => row.id !== id));
      return;
    }
    try {
      console.log(id);
      await deleteSalesData(id);
      fetchData();
    } catch (err) {
      console.error("Error deleting row:", err);
    }
  };

  if (loading) return <p className="text-center p-4">Loading...</p>;

  return (
    <div className="overflow-x-auto p-4">
      <button
        onClick={handleAddRow}
        className="mb-3 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add Row
      </button>
      <table className="table-auto w-full border border-gray-300">
        <thead className="">
          <tr>
            <th className="border px-4 py-2">Product Name</th>
            <th className="border px-4 py-2">Q1 Sales</th>
            <th className="border px-4 py-2">Q2 Sales</th>
            <th className="border px-4 py-2">Q3 Sales</th>
            <th className="border px-4 py-2">Q4 Sales</th>
            <th className="border px-4 py-2">Target</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {["product_name", "q1_sales", "q2_sales", "q3_sales", "q4_sales", "target"].map(
                (field) => (
                  <td key={field} className="border px-4 py-2">
                    <input
                      type={field === "product_name" ? "text" : "number"}
                      value={row[field as keyof SalesData] ?? ""}
                      onChange={(e) =>
                        handleChange(
                          i,
                          field as keyof SalesData,
                          field === "product_name" ? e.target.value : Number(e.target.value)
                        )
                      }
                      className="w-full border p-1 rounded"
                    />
                  </td>
                )
              )}
              <td className="border px-4 py-2 flex gap-2">
                <button
                  onClick={() => handleSaveRow(row)}
                  className="bg-green-500 text-white px-2 py-1 rounded"
                >
                  Save
                </button>
                <button
                  onClick={() => handleDeleteRow(row.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
