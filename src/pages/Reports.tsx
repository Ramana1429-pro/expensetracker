import { useSelector } from "react-redux";
import { RootState } from "../app/store";
import { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

export default function Reports() {
  const expenses = useSelector((state: RootState) => state.expenses.expenses);
  const [viewType, setViewType] = useState<"category" | "weekly">("category");
  
  // ✅ New state for Month selection (Format: YYYY-MM)
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().substring(0, 7)
  );

  const categoryData = useMemo(() => {
    const grouped: { [key: string]: number } = {};
    expenses.forEach((exp) => {
      const cat = exp.category || "Other";
      grouped[cat] = (grouped[cat] || 0) + Number(exp.amount);
    });
    return Object.keys(grouped).map((category) => ({
      name: category,
      amount: grouped[category]
    }));
  }, [expenses]);

  // New logic to group by Weeks in the selected Month
  const monthlyWeeklyData = useMemo(() => {
    const weeks = ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"];
    const grouped = weeks.reduce((acc, week) => ({ ...acc, [week]: 0 }), {} as any);

    expenses.forEach((exp) => {
      const expDate = new Date(exp.date);
      const expMonth = expDate.toISOString().substring(0, 7);

      // Only process expenses for the selected month
      if (expMonth === selectedMonth) {
        const day = expDate.getDate();
        const weekIndex = Math.ceil(day / 7); // 1-7 = W1, 8-14 = W2...
        const weekName = `Week ${Math.min(weekIndex, 5)}`; 
        grouped[weekName] += Number(exp.amount);
      }
    });

    return weeks.map(week => ({ name: week, amount: grouped[week] }));
  }, [expenses, selectedMonth]);

  const activeData = viewType === "category" ? categoryData : monthlyWeeklyData;

  return (
    <div style={{ 
      height: "calc(100vh - 64px)", 
      overflow: "hidden", 
      display: "flex", 
      flexDirection: "column", 
      padding: "20px", 
      boxSizing: "border-box",
      backgroundColor: "#f8f9fa" 
    }}>
      
      <h2 style={{ textAlign: "center", margin: "0 0 10px 0" }}>Expense Analysis</h2>

      {/* Month Picker - Shows only when "By Weekday" (Monthly Weeks) is active */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "15px", marginBottom: "20px" }}>
        <div style={{ background: "#e0e0e0", padding: "5px", borderRadius: "10px", display: "flex", gap: "5px" }}>
          <button onClick={() => setViewType("category")} style={toggleButtonStyle(viewType === "category")}>By Category</button>
          <button onClick={() => setViewType("weekly")} style={toggleButtonStyle(viewType === "weekly")}>By Week</button>
        </div>

        {viewType === "weekly" && (
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <label style={{ fontWeight: "bold", fontSize: "14px" }}>Month:</label>
            <input 
              type="month" 
              value={selectedMonth} 
              onChange={(e) => setSelectedMonth(e.target.value)}
              style={{ padding: "8px", borderRadius: "8px", border: "1px solid #ccc" }}
            />
          </div>
        )}
      </div>

      <div style={{
        flex: 1,
        minHeight: 0,
        background: "#fff",
        padding: "20px",
        borderRadius: "16px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
        display: "flex",
        flexDirection: "column"
      }}>
        <h3 style={{ textAlign: "center", marginBottom: "10px", color: "#555" }}>
          {viewType === "category" ? "Expenses by Category" : `Weekly Summary for ${selectedMonth}`}
        </h3>
        
        <div style={{ flex: 1, width: "100%", minHeight: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart 
              data={activeData} 
              margin={{ top: 20, right: 30, left: 20, bottom: 60 }} 
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
              
              <XAxis 
                dataKey="name" 
                tick={{ fill: '#666', fontSize: 13 }}
                label={{ 
                  value: viewType === "category" ? 'Category' : 'Week of Month', 
                  position: 'insideBottom', 
                  offset: -45, 
                  style: { fill: '#333', fontWeight: 'bold' } 
                }} 
              />
              
              <YAxis 
                tick={{ fill: '#666', fontSize: 13 }}
                label={{ value: 'Amount (₹)', angle: -90, position: 'insideLeft', style: { fill: '#333', fontWeight: 'bold' } }} 
                tickFormatter={(val) => `₹${val}`} 
              />
              
              <Tooltip cursor={false} formatter={(val: any) => [`₹${val}`, "Total"]} />
              
              <Bar 
                dataKey="amount" 
                fill={viewType === "category" ? "#1e90ff" : "#4caf50"} 
                radius={[6, 6, 0, 0]} 
                barSize={50} 
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

const toggleButtonStyle = (isActive: boolean): React.CSSProperties => ({
  padding: "10px 20px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  transition: "0.3s",
  backgroundColor: isActive ? "#fff" : "transparent",
  color: isActive ? "#000" : "#666",
  boxShadow: isActive ? "0 2px 6px rgba(0,0,0,0.1)" : "none"
});