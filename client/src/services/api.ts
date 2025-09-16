import axios from "axios";
import type { SalesData } from "../types/sales";

const BASE_URL = "http://127.0.0.1:8000/api/sales-data";

export const getSalesData = () => axios.get<SalesData[]>(BASE_URL);
export const addSalesData = (data: SalesData) => axios.post<SalesData>(BASE_URL, data);
export const updateSalesData = (id: number, data: SalesData) =>
  axios.put<SalesData>(`${BASE_URL}/${id}`, data);
export const deleteSalesData = (id: number) => axios.delete(`${BASE_URL}/${id}`);
