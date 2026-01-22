import { Star, Quote } from "lucide-react";
import { useRef, useEffect, useState } from "react";

const Testimonials = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const testimonials = [
    {
      quote:
        "PublishStride transformed my rough manuscript into a bestseller. Their attention to detail and professional guidance made all the difference.",
      author: "Sarah Mitchell",
      role: "Fiction Author",
      book: "The Last Summer",
      rating: 5,
    },
    {
      quote:
        "From editing to distribution, every step was seamless. I couldn't have asked for a better publishing partner for my debut novel.",
      author: "James Rodriguez",
      role: "First-time Author",
      book: "Silent Echoes",
      rating: 5,
    },
    {
      quote:
        "The cover design exceeded all my expectations. My book stands out on every shelf, and sales have been incredible since launch.",
      author: "Emily Chen",
      role: "Romance Writer",
      book: "Love in Paris",
      rating: 5,
    },
    {
      quote:
        "Their marketing support helped me reach readers I never thought possible. Truly a game-changer for independent authors.",
      author: "Michael Thompson",
      role: "Self-Help Author",
      book: "Finding Purpose",
      rating: 5,
    },
    {
      quote:
        "Professional, responsive, and genuinely invested in my success. PublishStride is the gold standard in self-publishing.",
      author: "Lisa Martinez",
      role: "Children's Author",
      book: "Adventures of Max",
      rating: 5,
    },
    {
      quote:
        "The audiobook production was phenomenal. The narrator they matched me with perfectly captured my story's essence.",
      author: "David Kim",
      role: "Thriller Author",
      book: "Dark Waters",
      rating: 5,
    },
  ];

  // Duplicate testimonials for infinite scroll effect
  const allTestimonials = [...testimonials, ...testimonials];

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || isPaused) return;

    let animationFrameId: number;
    let scrollPosition = 0;
    const scrollSpeed = 0.5;

    const animate = () => {
      if (scrollContainer) {
        scrollPosition += scrollSpeed;
        const maxScroll = scrollContainer.scrollWidth / 2;
        
        if (scrollPosition >= maxScroll) {
          scrollPosition = 0;
        }
        
        scrollContainer.scrollLeft = scrollPosition;
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isPaused]);

  return (
    <section id="testimonials" className="py-24 bg-secondary/30 overflow-hidden">
      <div className="container mx-auto px-6 mb-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mt-4 mb-6 text-foreground">
            What Our <span className="text-gold-gradient">Authors Say</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Join thousands of satisfied authors who have brought their stories to
            life with PublishStride.
          </p>
        </div>
      </div>

      {/* Horizontal Scrolling Testimonials */}
      <div
        ref={scrollRef}
        className="testimonial-scroll px-6"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {allTestimonials.map((testimonial, index) => (
          <div
            key={index}
            className="testimonial-card bg-card rounded-2xl p-8 border border-border hover:border-gold/30 transition-all duration-300 hover:shadow-xl"
          >
            {/* Quote Icon */}
            <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-6">
              <Quote className="w-6 h-6 text-gold" />
            </div>

            {/* Rating */}
            <div className="flex gap-1 mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-gold"
                  fill="currentColor"
                />
              ))}
            </div>

            {/* Quote */}
            <p className="text-foreground mb-6 leading-relaxed font-medium">
              "{testimonial.quote}"
            </p>

            {/* Author Info */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center text-primary-foreground font-bold">
                {testimonial.author.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-foreground">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.role} • <span className="text-gold">{testimonial.book}</span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
