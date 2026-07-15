import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FaBrain, FaHeartbeat, FaUsers, FaCalendarCheck } from "react-icons/fa";

const services = [
  {
    category: "Brain Scans & Assessments",
    icon: FaBrain,
    items: [
      { name: "Neuropsychological Assessment", price: "Dependent on tests" },
      { name: "Neuroimaging", price: "Dependent on scan" },
      { name: "Medico-legal Assessments", price: "Variable" },
      { name: "Brain Profiling", price: "R2,500" },
    ],
  },
  {
    category: "Therapy & Wellness",
    icon: FaHeartbeat,
    items: [
      { name: "Dietician", price: "Variable" },
      { name: "Hormone Assessment & Screening", price: "Variable" },
      { name: "Psychometry", price: "Variable" },
      { name: "Educational Psychologist", price: "Variable" },
      { name: "Industrial Psychology", price: "Variable" },
      { name: "Occupational Therapy", price: "Variable" },
      { name: "Life Coach", price: "Variable" },
      { name: "Online Therapy", price: "R350" },
    ],
  },
  {
    category: "Classes & Support",
    icon: FaUsers,
    items: [
      { name: "ADHD Symptom Management for Adults", price: "Contact us" },
      { name: "Mindfulness Training", price: "Contact us" },
      { name: "Anxiety & Stress Management", price: "Contact us" },
      { name: "Sleep Disorders", price: "Contact us" },
      { name: "Yoga for Mental Health", price: "From R130" },
      { name: "Support Group: Brain Injuries", price: "Contact us" },
      { name: "Support Group for Men", price: "R250" },
    ],
  },
];

export const ServicesSection = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive mental health and brain care services tailored to your unique needs
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-medical-teal to-medical-cyan mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.category}
                className={`hover:shadow-[var(--shadow-hover)] transition-all duration-300 hover:-translate-y-1 border-border/50 animate-slide-up stagger-${idx + 1}`}
              >
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-3 bg-gradient-to-br from-medical-teal to-medical-cyan rounded-lg">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <CardTitle className="text-xl">{service.category}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {service.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-start pb-3 border-b border-border/50 last:border-0">
                      <div className="flex-1">
                        <p className="text-sm font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">{item.price}</p>
                      </div>
                      <Button 
                        variant="medical" 
                        size="sm" 
                        className="ml-2 shrink-0"
                        onClick={() => window.location.href = `/contact?service=${encodeURIComponent(item.name)}`}
                      >
                        Book Now
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
