import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import type { FeeSplit } from "@shared/schema";

interface FeeChartProps {
  feeSplit: FeeSplit;
  size?: "sm" | "md" | "lg";
}

export function FeeChart({ feeSplit, size = "md" }: FeeChartProps) {
  const data = [
    { name: "Platform", value: feeSplit.platformFee, color: "#00F5FF" },
    { name: "Creator", value: feeSplit.creatorFee, color: "#00D4DD" },
    { name: "Buyback", value: feeSplit.buybackFee, color: "#00B3BB" },
    { name: "Staking", value: feeSplit.stakingFee, color: "#009999" },
    { name: "Reserve", value: feeSplit.reserveFee, color: "#007777" },
  ];

  const sizeConfig = {
    sm: { height: 180, outerRadius: 60, innerRadius: 40 },
    md: { height: 280, outerRadius: 90, innerRadius: 60 },
    lg: { height: 350, outerRadius: 120, innerRadius: 80 },
  };

  const config = sizeConfig[size];

  return (
    <div style={{ width: "100%", height: config.height }} data-testid="chart-fee-distribution">
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={config.innerRadius}
            outerRadius={config.outerRadius}
            paddingAngle={2}
            dataKey="value"
            strokeWidth={0}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--popover))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              padding: "8px 12px",
            }}
            labelStyle={{ color: "hsl(var(--foreground))" }}
            formatter={(value: number) => [`${value}%`, ""]}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            formatter={(value) => (
              <span className="text-sm text-foreground">{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
