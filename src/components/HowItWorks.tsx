import { FileText, Palette, Truck, Award } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: FileText,
      step: "01",
      title: "Submit Your Manuscript",
      description:
        "Upload your manuscript in any format. Our team reviews it within 48 hours and provides detailed feedback.",
    },
    {
      icon: Palette,
      step: "02",
      title: "Design & Editing",
      description:
        "Professional editors refine your content while our designers create a stunning cover and interior layout.",
    },
    {
      icon: Truck,
      step: "03",
      title: "Print & Distribute",
      description:
        "We handle printing, quality control, and distribution to major retailers and platforms worldwide.",
    },
    {
      icon: Award,
      step: "04",
      title: "Launch & Promote",
      description:
        "Your book goes live with marketing support, author profiles, and ongoing sales tracking.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">
            Our Process
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mt-4 mb-6 text-foreground">
            How Publishing <span className="text-gold-gradient">Works</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A simple, streamlined process designed to turn your manuscript into a
            professionally published book.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative group"
            >
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-full h-0.5 bg-border" />
              )}

              <div className="relative bg-card rounded-2xl p-8 shadow-lg border border-border hover-lift group-hover:border-gold/30">
                {/* Step Number */}
                <span className="absolute -top-3 -right-3 w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-primary-foreground font-bold text-sm">
                  {step.step}
                </span>

                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-gold/10 transition-colors">
                  <step.icon className="w-7 h-7 text-gold" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-serif font-bold mb-3 text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
