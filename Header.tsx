import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FaEye, FaUser } from "react-icons/fa";
import blogSleepFood from "@/assets/blog-sleep-food.jpg";
import blogBrainSleep from "@/assets/blog-brain-sleep.jpg";
import blogSleepTips from "@/assets/blog-sleep-tips.jpg";

const blogs = [
  {
    title: "Which Foods Can Help You Get a Good Night's Sleep?",
    image: blogSleepFood,
    author: "pennyedwins",
    views: 1247,
  },
  {
    title: "Importance of Sleep for Optimal Brain Functioning",
    image: blogBrainSleep,
    author: "pennyedwins",
    views: 2891,
  },
  {
    title: "Secrets to Achieving Optimal Sleep: 7 Expert Tips to Maintain Healthy Sleep Patterns and Transform Your Life",
    image: blogSleepTips,
    author: "pennyedwins",
    views: 3456,
  },
];

export const BlogSection = () => {
  return (
    <section className="py-16 md:py-24 bg-medical-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Latest Insights</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Expert advice and research on mental health and brain wellness
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-medical-teal to-medical-cyan mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <Card
              key={index}
              className={`overflow-hidden hover:shadow-[var(--shadow-hover)] transition-all duration-300 hover:-translate-y-1 cursor-pointer group animate-scale-in stagger-${index + 1}`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              <CardHeader>
                <CardTitle className="text-lg line-clamp-2 group-hover:text-primary transition-colors">
                  {blog.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <FaUser className="h-4 w-4" />
                    <span>{blog.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaEye className="h-4 w-4" />
                    <span>{blog.views.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
