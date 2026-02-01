import { Leaf, Droplets, Factory, Sparkles } from "lucide-react";

const stories = [
  {
    icon: Droplets,
    title: "Algae Harvesting",
    description:
      "Our teams collect nuisance algae from Bahrain's coastal waters, turning an environmental problem into a resource.",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    icon: Leaf,
    title: "Carbon Capture",
    description:
      "Each kilogram of algae absorbs significant CO₂ during growth, actively reducing atmospheric carbon.",
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    icon: Factory,
    title: "Bio-Processing",
    description:
      "Harvested algae is processed into bio-fertilizer and bio-plastic, creating sustainable alternatives.",
    color: "from-primary/20 to-yellow-500/20",
  },
  {
    icon: Sparkles,
    title: "Green Products",
    description:
      "Our bio-products replace petroleum-based alternatives, completing the sustainability cycle.",
    color: "from-purple-500/20 to-pink-500/20",
  },
];

export function ImpactStory() {
  return (
    <div className="glass-card rounded-2xl p-6 animate-fade-in" style={{ animationDelay: "500ms" }}>
      <h3 className="text-lg font-semibold text-foreground mb-2">
        Our Impact Journey
      </h3>
      <p className="text-sm text-foreground/60 mb-6">
        From nuisance to resource – the OffsetX process
      </p>

      <div className="grid gap-4">
        {stories.map((story, index) => (
          <div
            key={story.title}
            className="group flex gap-4 p-4 rounded-xl bg-gradient-to-r hover:scale-[1.01] transition-all duration-300"
            style={{
              background: `linear-gradient(135deg, ${story.color.split(" ")[0].replace("from-", "rgba(")}, ${story.color.split(" ")[1].replace("to-", "rgba(")})`,
            }}
          >
            <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-foreground/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <story.icon className="h-6 w-6 text-foreground" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium text-foreground/50">
                  Step {index + 1}
                </span>
                <div className="h-px flex-1 bg-foreground/10" />
              </div>
              <h4 className="font-semibold text-foreground mb-1">{story.title}</h4>
              <p className="text-sm text-foreground/70">{story.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
