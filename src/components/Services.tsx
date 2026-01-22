import { Button } from "@/components/ui/button";
import { 
  PenTool, 
  Image, 
  BookOpen, 
  Globe, 
  BarChart, 
  Headphones,
  ArrowRight 
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: PenTool,
      title: "Professional Editing",
      description:
        "Comprehensive editing services including developmental, line, and copy editing by industry experts.",
      features: ["Developmental Editing", "Line Editing", "Proofreading"],
    },
    {
      icon: Image,
      title: "Cover Design",
      description:
        "Eye-catching custom cover designs that stand out on shelves and capture your book's essence.",
      features: ["Custom Artwork", "Multiple Revisions", "Print & Digital"],
    },
    {
      icon: BookOpen,
      title: "Interior Formatting",
      description:
        "Beautiful interior layouts with professional typography and formatting for all formats.",
      features: ["Print Layout", "eBook Formatting", "Illustrations"],
    },
    {
      icon: Globe,
      title: "Global Distribution",
      description:
        "Reach readers worldwide through major retailers, libraries, and online platforms.",
      features: ["Amazon", "Barnes & Noble", "Libraries"],
    },
    {
      icon: BarChart,
      title: "Marketing Support",
      description:
        "Strategic marketing plans to help your book reach its target audience effectively.",
      features: ["Author Website", "Social Media", "Press Release"],
    },
    {
      icon: Headphones,
      title: "Audiobook Production",
      description:
        "High-quality audiobook production with professional narrators and studio recording.",
      features: ["Pro Narration", "Sound Design", "Distribution"],
    },
  ];

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mt-4 mb-6 text-foreground">
            Everything You Need to{" "}
            <span className="text-gold-gradient">Publish</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive publishing services tailored to bring your book to life
            and into the hands of readers everywhere.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group card-gradient rounded-2xl p-8 border border-border hover:border-gold/30 hover-lift"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl gold-gradient flex items-center justify-center mb-6 shadow-lg">
                <service.icon className="w-7 h-7 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-serif font-bold mb-3 text-foreground">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Link */}
              <a
                href="#"
                className="inline-flex items-center gap-2 text-gold font-medium group-hover:gap-3 transition-all"
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button variant="hero" size="xl">
            View All Services
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
