import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const locations = [
  {
    city: "Cape Town",
    building: "The Coloseum",
    address: "1st Floor, Century Way, Century City",
    postalCode: "Cape Town, 7441",
  },
  {
    city: "Johannesburg",
    building: "West Tower",
    address: "Nelson Mandela Square",
    postalCode: "Sandton, 2146",
  },
];

export const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you as soon as possible.",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="py-16 md:py-24 bg-medical-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Get In Touch</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Reach out to us at either of our locations or send us a message
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-medical-teal to-medical-cyan mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {locations.map((location, index) => (
            <Card key={index} className="hover:shadow-[var(--shadow-hover)] transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-medical-teal" />
                  {location.city}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="font-semibold">{location.building}</p>
                <p className="text-muted-foreground">{location.address}</p>
                <p className="text-muted-foreground">{location.postalCode}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-medical-teal to-medical-cyan rounded-lg">
                <FaPhone className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="font-semibold">Phone</p>
                <a href="tel:+27836164934" className="text-muted-foreground hover:text-primary">
                  +27 83 616 4934
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-medical-teal to-medical-cyan rounded-lg">
                <FaEnvelope className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="font-semibold">Email</p>
                <a href="mailto:penny.edwins@gmail.com" className="text-muted-foreground hover:text-primary">
                  penny.edwins@gmail.com
                </a>
              </div>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Send Us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <Input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
                <Textarea
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  required
                />
                <Button type="submit" variant="medical" className="w-full">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
