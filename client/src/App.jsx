import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import AddTransactions from "./pages/AddTransactions";
import "./App.css";
import "./styles/theme.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <Sidebar />
        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add" element={<AddTransactions />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
