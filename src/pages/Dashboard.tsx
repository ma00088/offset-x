import { Cloud, Leaf, Beaker, Recycle } from "lucide-react";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { MetricsChart } from "@/components/dashboard/MetricsChart";
import { ImpactStory } from "@/components/dashboard/ImpactStory";

const CARBON_CREDIT_VALUE_USD = 5;
const metrics = [
  {
    title: "CO₂ Absorbed",
    value: 2774,
    unit: "tons",
    icon: <Cloud className="h-6 w-6" />,
    trend: 12.5,
    tooltip: "Total carbon dioxide captured through algae photosynthesis since project inception.",
    financial: `$${(2774 * CARBON_CREDIT_VALUE_USD).toLocaleString()} (~${Math.round(2774/100)} carbon credits)`
  },
  {
    title: "Algae Harvested",
    value: 15620,
    unit: "kg",
    icon: <Leaf className="h-6 w-6" />,
    trend: 8.3,
    tooltip: "Raw algae biomass collected from Bahrain's coastal waters.",
  },
  {
    title: "Bio-fertilizer Produced",
    value: 8450,
    unit: "kg",
    icon: <Beaker className="h-6 w-6" />,
    trend: 15.2,
    tooltip: "Organic fertilizer created from processed algae, replacing chemical alternatives.",
  },
  {
    title: "Bio-plastic Produced",
    value: 3280,
    unit: "kg",
    icon: <Recycle className="h-6 w-6" />,
    trend: 22.8,
    tooltip: "Biodegradable plastic alternatives manufactured from algae polymers.",
  },
];

export default function Dashboard() {
  return (
    <div className="container py-8">
      {/* Hero Section */}
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          Environmental <span className="text-primary">Dashboard</span>
        </h1>
        <p className="text-foreground/70 max-w-2xl">
          Real-time monitoring of our environmental impact. Track carbon capture,
          algae harvesting, and sustainable product creation.
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {metrics.map((metric, index) => (
          <MetricCard
            key={metric.title}
            {...metric}
            delay={index * 100}
          />
        ))}
      </div>

      {/* Charts & Stories */}
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <MetricsChart />
        </div>
        <div className="lg:col-span-2">
          <ImpactStory />
        </div>
      </div>
    </div>
  );
}
