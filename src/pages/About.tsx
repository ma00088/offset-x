import { GraduationCap, Target, Globe, Award, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const milestones = [
  { year: "2025", title: "University Project", description: "Started as an environmental science thesis" },
  { year: "2025", title: "Prototype Phase", description: "First successful algae harvesting pilot" },
  { year: "2026", title: "Scale Up", description: "Expanded operations across Bahrain's coast" },
  { year: "2026", title: "Vision", description: "Reduce Bahrain's carbon footprint by 10%" },
];

export default function About() {
  return (
    <div className="container py-8">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4">
          Our Story
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          OffsetX{" "}
          <span className="text-primary">Solar Powered Off-Shore MicroAlgae Farm</span>
        </h1>
        <p className="text-lg text-foreground/70">
          What started as a university project has grown into a mission to transform
          Bahrain's environmental landscape, one algae bloom at a time.
        </p>
      </div>

      {/* Mission Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {[
          {
            icon: GraduationCap,
            title: "Academic Roots",
            description:
              "Born from research at Bahrain's leading university, UTB, combining marine biology with sustainable technology.",
          },
          {
            icon: Target,
            title: "Clear Mission",
            description:
              "Convert environmental problems into sustainable solutions while creating economic value for local communities.",
          },
          {
            icon: Globe,
            title: "Global Impact",
            description:
              "Setting a blueprint for coastal nations to tackle algae blooms while reducing carbon emissions.",
          },
        ].map((card, index) => (
          <div
            key={card.title}
            className="glass-card rounded-2xl p-8 text-center group hover:scale-[1.02] transition-all duration-300 animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="h-16 w-16 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <card.icon className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">
              {card.title}
            </h3>
            <p className="text-foreground/70">{card.description}</p>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="glass-card rounded-2xl p-8 mb-16 animate-fade-in" style={{ animationDelay: "300ms" }}>
        <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
          Our Journey
        </h2>
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent hidden md:block" />

          <div className="space-y-8 md:space-y-0">
            {milestones.map((milestone, index) => (
              <div
                key={milestone.year}
                className={`relative flex items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div className="glass-card rounded-xl p-6 inline-block">
                    <span className="text-primary font-bold text-lg">
                      {milestone.year}
                    </span>
                    <h3 className="text-lg font-semibold text-foreground mt-1">
                      {milestone.title}
                    </h3>
                    <p className="text-foreground/70 text-sm mt-1">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Center Dot */}
                <div className="hidden md:flex items-center justify-center">
                  <div className="h-4 w-4 rounded-full bg-primary ring-4 ring-primary/30" />
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Before/After Section */}
      <div className="mb-16 animate-fade-in" style={{ animationDelay: "400ms" }}>
        <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
          Environmental Impact
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass-card rounded-2xl p-8 border-2 border-red-500/30">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-full bg-red-500/20 flex items-center justify-center">
                <span className="text-red-400 font-bold">✕</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground">Before OffsetX</h3>
            </div>
            <ul className="space-y-3 text-foreground/70">
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-1">•</span>
                Algae blooms causing coastal pollution
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-1">•</span>
                Marine ecosystems under stress
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-1">•</span>
                Rising CO₂ levels unchecked
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-1">•</span>
                Petroleum-based products dominant
              </li>
            </ul>
          </div>

          <div className="glass-card rounded-2xl p-8 border-2 border-primary/30">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                <Award className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">After OffsetX</h3>
            </div>
            <ul className="space-y-3 text-foreground/70">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                Clean coastal waters restored
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                Marine biodiversity recovering
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                Thousands of tons of CO₂ captured
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">✓</span>
                Sustainable bio-products available
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center animate-fade-in" style={{ animationDelay: "500ms" }}>
        <h2 className="text-2xl font-bold text-foreground mb-4">
          Ready to Learn More?
        </h2>
        <p className="text-foreground/70 mb-6 max-w-md mx-auto">
          Get in touch with our team to explore partnership opportunities or learn
          more about our technology.
        </p>
        <Button variant="sun" size="lg" asChild>
          <Link to="/contact">
            Contact Us <ArrowRight className="h-5 w-5 ml-2" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
