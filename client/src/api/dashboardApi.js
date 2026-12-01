import axios from "axios";

export async function fetchDashboard(month) {
  const { data } = await axios.get("http://localhost:5000/api/dashboard", {
    params: month ? { month } : {},
  });
  return data;
}

export async function resetData() {
  const { data } = await axios.delete("http://localhost:5000/api/transactions");
  return data;
}
