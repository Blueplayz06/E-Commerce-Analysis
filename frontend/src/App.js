import { useState, useEffect } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const API = {
  sales: null,
  products: null,
  activity: null,
};

const SALES_DATA = [
  { hour: "00", revenue: 5661 }, { hour: "01", revenue: 1153 }, { hour: "02", revenue: 6425 },
  { hour: "03", revenue: 1672 }, { hour: "04", revenue: 5683 }, { hour: "05", revenue: 19387 },
  { hour: "06", revenue: 10439 }, { hour: "07", revenue: 5504 }, { hour: "08", revenue: 2881 },
  { hour: "09", revenue: 15281 }, { hour: "10", revenue: 5714 }, { hour: "11", revenue: 10828 },
  { hour: "12", revenue: 8200 }, { hour: "13", revenue: 4339 }, { hour: "14", revenue: 7100 },
  { hour: "15", revenue: 2410 }, { hour: "16", revenue: 14368 }, { hour: "17", revenue: 8312 },
  { hour: "18", revenue: 6101 }, { hour: "19", revenue: 9200 }, { hour: "20", revenue: 13889 },
  { hour: "21", revenue: 7637 }, { hour: "22", revenue: 4100 }, { hour: "23", revenue: 2193 },
];

const PRODUCTS_DATA = [
  { name: "Wireless Earbuds", category: "Electronics", revenue: 124800, sold: 48 },
  { name: "Running Shoes", category: "Fashion", revenue: 98200, sold: 31 },
  { name: "Smart Watch", category: "Electronics", revenue: 87500, sold: 22 },
  { name: "Yoga Mat", category: "Sports", revenue: 42100, sold: 34 },
  { name: "Desk Lamp", category: "Home", revenue: 18900, sold: 21 },
];

const ACTIVITY_DATA = [
  { order_id: 201, product: "Smart Watch", amount: 8999, quantity: 1, time: "2025-01-15 23:45:00", category: "Electronics" },
  { order_id: 200, product: "Wireless Earbuds", amount: 4998, quantity: 2, time: "2025-01-15 23:12:00", category: "Electronics" },
  { order_id: 199, product: "Running Shoes", amount: 3299, quantity: 1, time: "2025-01-15 22:58:00", category: "Fashion" },
  { order_id: 198, product: "Yoga Mat", amount: 2598, quantity: 2, time: "2025-01-15 22:30:00", category: "Sports" },
  { order_id: 197, product: "Desk Lamp", amount: 899, quantity: 1, time: "2025-01-15 22:01:00", category: "Home" },
];

function MetricCard({ label, value, delta, up }) {
  return (
    <div style={{ background: "#1a1a2e", border: "1px solid #2a2a4a", borderRadius: 12, padding: "16px 20px" }}>
      <div style={{ fontSize: 11, color: "#888", letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 700, color: "#fff" }}>{value}</div>
      <div style={{ fontSize: 12, marginTop: 6, color: up ? "#1D9E75" : "#e05c5c" }}>{delta}</div>
    </div>
  );
}

export default function App() {
  const [activeUsers, setActiveUsers] = useState(142);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveUsers(u => u + Math.floor(Math.random() * 5 - 2));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const totalRevenue = SALES_DATA.reduce((a, b) => a + b.revenue, 0);

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f1a", color: "#fff", fontFamily: "'Segoe UI',sans-serif", padding: 24 }}>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>store<span style={{ color: "#378ADD" }}>IQ</span></h1>
          <div style={{ fontSize: 12, color: "#888", marginTop: 4 }}>Real-time e-commerce analytics</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#1D9E75" }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#1D9E75", animation: "pulse 1.5s infinite" }}></div>
          Live
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 24 }}>
        <MetricCard label="Revenue (today)" value={"₹" + totalRevenue.toLocaleString()} delta="↑ 12.4% vs yesterday" up={true} />
        <MetricCard label="Orders" value="3,847" delta="↑ 8.1% vs yesterday" up={true} />
        <MetricCard label="Active Users" value={activeUsers} delta="↑ live count" up={true} />
        <MetricCard label="Avg Order Value" value="₹214" delta="↓ 2.3% vs yesterday" up={false} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 12, marginBottom: 24 }}>
        <div style={{ background: "#1a1a2e", border: "1px solid #2a2a4a", borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 16, letterSpacing: 1, textTransform: "uppercase" }}>Hourly Revenue</div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={SALES_DATA}>
              <XAxis dataKey="hour" tick={{ fill: "#888", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#888", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => v / 1000 + "k"} />
              <Tooltip contentStyle={{ background: "#1a1a2e", border: "1px solid #2a2a4a", borderRadius: 8 }} formatter={v => ["₹" + v.toLocaleString(), "Revenue"]} />
              <Line type="monotone" dataKey="revenue" stroke="#378ADD" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: "#1a1a2e", border: "1px solid #2a2a4a", borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 16, letterSpacing: 1, textTransform: "uppercase" }}>Top Products by Revenue</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={PRODUCTS_DATA} layout="vertical">
              <XAxis type="number" tick={{ fill: "#888", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => v / 1000 + "k"} />
              <YAxis type="category" dataKey="name" tick={{ fill: "#888", fontSize: 10 }} axisLine={false} tickLine={false} width={100} />
              <Tooltip contentStyle={{ background: "#1a1a2e", border: "1px solid #2a2a4a", borderRadius: 8 }} formatter={v => ["₹" + v.toLocaleString(), "Revenue"]} />
              <Bar dataKey="revenue" fill="#534AB7" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={{ background: "#1a1a2e", border: "1px solid #2a2a4a", borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 16, letterSpacing: 1, textTransform: "uppercase" }}>Top Products</div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ color: "#888", fontSize: 11 }}>
                <th style={{ textAlign: "left", paddingBottom: 8 }}>Product</th>
                <th style={{ textAlign: "right", paddingBottom: 8 }}>Revenue</th>
                <th style={{ textAlign: "right", paddingBottom: 8 }}>Sold</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTS_DATA.map((p, i) => (
                <tr key={i} style={{ borderTop: "1px solid #2a2a4a" }}>
                  <td style={{ padding: "8px 0", color: "#ccc" }}>{p.name}</td>
                  <td style={{ textAlign: "right", padding: "8px 0", color: "#fff" }}>₹{p.revenue.toLocaleString()}</td>
                  <td style={{ textAlign: "right", padding: "8px 0", color: "#1D9E75" }}>{p.sold}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ background: "#1a1a2e", border: "1px solid #2a2a4a", borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 16, letterSpacing: 1, textTransform: "uppercase" }}>Live Activity</div>
          {ACTIVITY_DATA.map((a, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderTop: i > 0 ? "1px solid #2a2a4a" : "none" }}>
              <div>
                <div style={{ fontSize: 13, color: "#fff" }}>Order #{a.order_id} — {a.product}</div>
                <div style={{ fontSize: 11, color: "#888", marginTop: 2 }}>{a.time}</div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1D9E75" }}>₹{a.amount.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}