import { PieChart, Pie, Tooltip, Legend, Cell } from "recharts";

const ApplicationsPieChart = ({ applied, shortlisted, rejected }) => {
  const data = [
    { name: "Applied", value: applied },
    { name: "Shortlisted", value: shortlisted },
    { name: "Rejected", value: rejected },
  ];

  // ✅ Simple color list (recharts needs this)
  const COLORS = ["#2563eb", "#16a34a", "#dc2626"];

  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "14px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        marginTop: "20px",
      }}
    >
      <h2 style={{ fontSize: "18px", fontWeight: 800, marginBottom: "16px" }}>
        Application Status Analytics
      </h2>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <PieChart width={420} height={260}>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={90}
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </div>
    </div>
  );
};

export default ApplicationsPieChart;
