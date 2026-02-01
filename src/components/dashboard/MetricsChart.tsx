import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", co2: 120, algae: 85, fertilizer: 42, plastic: 28 },
  { month: "Feb", co2: 145, algae: 92, fertilizer: 48, plastic: 32 },
  { month: "Mar", co2: 168, algae: 110, fertilizer: 55, plastic: 38 },
  { month: "Apr", co2: 195, algae: 128, fertilizer: 62, plastic: 44 },
  { month: "May", co2: 220, algae: 145, fertilizer: 72, plastic: 52 },
  { month: "Jun", co2: 258, algae: 165, fertilizer: 85, plastic: 60 },
  { month: "Jul", co2: 290, algae: 188, fertilizer: 95, plastic: 68 },
  { month: "Aug", co2: 325, algae: 210, fertilizer: 108, plastic: 78 },
];

export function MetricsChart() {
  return (
    <div
      className="glass-card rounded-2xl p-6 animate-fade-in"
      style={{ animationDelay: "400ms" }}
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Environmental Impact Trends
          </h3>
          <p className="text-sm text-foreground/60">
            Monthly progress across all metrics
          </p>
        </div>
        <div className="flex gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-primary" />
            <span className="text-foreground/70">CO₂ Absorbed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-400" />
            <span className="text-foreground/70">Algae Harvested</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-yellow-400" />
            <span className="text-foreground/70">Financial Value</span>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorCo2" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor="hsl(52, 71%, 63%)"
                stopOpacity={0.4}
              />
              <stop
                offset="95%"
                stopColor="hsl(52, 71%, 63%)"
                stopOpacity={0}
              />
            </linearGradient>
            <linearGradient id="colorAlgae" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor="hsl(152, 50%, 50%)"
                stopOpacity={0.4}
              />
              <stop
                offset="95%"
                stopColor="hsl(152, 50%, 50%)"
                stopOpacity={0}
              />
            </linearGradient>
            <linearGradient id="colorFinancial" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor="hsl(35, 85%, 60%)"
                stopOpacity={0.4}
              />
              <stop
                offset="95%"
                stopColor="hsl(35, 85%, 60%)"
                stopOpacity={0}
              />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(255,255,255,0.1)"
            vertical={false}
          />
          <XAxis
            dataKey="month"
            stroke="rgba(255,255,255,0.5)"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="rgba(255,255,255,0.5)"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(171 32% 35%)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              color: "white",
            }}
          />
          <Area
            type="monotone"
            dataKey="co2"
            stroke="hsl(52, 71%, 63%)"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorCo2)"
            name="CO₂ (tons)"
          />
          <Area
            type="monotone"
            dataKey="algae"
            stroke="hsl(152, 50%, 50%)"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorAlgae)"
            name="Algae (kg)"
          />
          <Area
            type="monotone"
            dataKey="financial"
            stroke="hsl(35, 85%, 60%)"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorFinancial)"
            name="Financial Value (USD)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
