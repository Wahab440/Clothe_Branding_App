const testimonials = [
  {
    id: 1,
    quote: "Impeccable quality and timeless design. Every piece feels like an investment in my wardrobe.",
    author: "Elena Martinez",
    role: "Creative Director",
  },
  {
    id: 2,
    quote: "The attention to detail is extraordinary. These garments are crafted to perfection.",
    author: "James Chen",
    role: "Architect",
  },
  {
    id: 3,
    quote: "Sophisticated, elegant, and beautifully made. Maison has become my go-to for luxury basics.",
    author: "Sophie Laurent",
    role: "Art Curator",
  },
];

export function TestimonialStrip() {
  return (
    <section className="py-32 px-8 md:px-12 bg-white">
      <div className="max-w-[1600px] mx-auto">
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="space-y-6">
              {/* Quote */}
              <p className="text-black leading-[1.6]" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', fontWeight: 300, fontStyle: 'italic' }}>
                "{testimonial.quote}"
              </p>
              
              {/* Author */}
              <div className="space-y-1">
                <p className="text-black" style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', fontWeight: 400 }}>
                  {testimonial.author}
                </p>
                <p className="text-[#888] tracking-[0.08em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '10px', letterSpacing: '0.08em' }}>
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
