import { useState } from "react";
import heroBrainScan from "@/assets/hero-brain-scan.jpg";
import heroTherapy from "@/assets/hero-therapy.jpg";
import heroMindfulness from "@/assets/hero-mindfulness.jpg";
import aboutBrain from "@/assets/about-brain.jpg";
import aboutTeam from "@/assets/about-team.jpg";

const portfolioItems = [
  { image: heroBrainScan, title: "Advanced Brain Imaging", category: "Neuroscience" },
  { image: heroTherapy, title: "Therapy Sessions", category: "Mental Health" },
  { image: heroMindfulness, title: "Mindfulness Practice", category: "Wellness" },
  { image: aboutBrain, title: "3D Brain Analysis", category: "Neuroscience" },
  { image: aboutTeam, title: "Expert Team", category: "Our Facilities" },
];

export const PortfolioSection = () => {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Neuroscience", "Mental Health", "Wellness", "Our Facilities"];

  const filteredItems = filter === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === filter);

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Portfolio</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our state-of-the-art facilities and services
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-medical-teal to-medical-cyan mx-auto mt-4" />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === category
                  ? "bg-gradient-to-r from-medical-teal to-medical-cyan text-white shadow-[var(--shadow-medical)]"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-lg cursor-pointer aspect-square animate-scale-in stagger-${(index % 3) + 1}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="text-white">
                  <p className="text-sm font-semibold text-medical-cyan mb-1">{item.category}</p>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
