import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Mail } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="gold-gradient rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-background/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-background/10 rounded-full translate-x-1/4 translate-y-1/4" />

            <div className="relative z-10">
              {/* Icon */}
              <div className="w-20 h-20 rounded-2xl bg-background/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-8">
                <BookOpen className="w-10 h-10 text-primary-foreground" />
              </div>

              {/* Content */}
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary-foreground mb-6">
                Ready to Publish Your Story?
              </h2>
              <p className="text-lg md:text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto">
                Join thousands of successful authors who have turned their dreams
                into published reality. Start your publishing journey today.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="xl"
                  className="bg-background text-foreground hover:bg-background/90 font-semibold shadow-xl"
                >
                  Get Started Now
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button
                  size="xl"
                  variant="outline"
                  className="border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent font-semibold"
                >
                  <Mail className="w-5 h-5" />
                  Contact Us
                </Button>
              </div>

              {/* Trust Indicator */}
              <p className="text-primary-foreground/70 text-sm mt-8">
                ✓ No upfront fees • ✓ Free consultation • ✓ 100% satisfaction
                guaranteed
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
