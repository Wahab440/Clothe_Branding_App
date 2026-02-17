import { ImageWithFallback } from './figma/ImageWithFallback';

export function EditorialLookbook() {
  return (
    <section className="py-32 px-8 md:px-12 bg-white">
      <div className="max-w-[1600px] mx-auto">
        {/* Section Header */}
        <div className="mb-20 space-y-4">
          <p className="tracking-[0.12em] uppercase text-[#888]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.12em' }}>
            Spring Campaign
          </p>
          <h2 className="text-black max-w-[600px]" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 300, letterSpacing: '0.01em' }}>
            The Modern Narrative
          </h2>
        </div>

        {/* Asymmetric Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* Large Image */}
          <div className="md:col-span-7">
            <div className="aspect-[4/5] bg-[#F5F5F3] overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1563721465742-cc3ead9deb36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbG9va2Jvb2slMjBlZGl0b3JpYWwlMjBtaW5pbWFsfGVufDF8fHx8MTc3MTEzNzMyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Editorial lookbook"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* Content + Small Image */}
          <div className="md:col-span-5 space-y-8 md:space-y-12">
            {/* Text Content */}
            <div className="space-y-6 py-8">
              <h3 className="text-black" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '32px', fontWeight: 400, letterSpacing: '0.01em' }}>
                Refined Simplicity
              </h3>
              <p className="text-[#666] leading-[1.8]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 300 }}>
                Our latest collection celebrates the beauty of understated elegance. Each piece is meticulously crafted to embody timeless sophistication while embracing modern sensibilities.
              </p>
              <p className="text-[#666] leading-[1.8]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 300 }}>
                Discover garments that transcend seasons, designed for the discerning individual who values quality and restraint.
              </p>
              <button className="group inline-flex items-center gap-3 pt-4 pb-1 border-b border-black transition-opacity hover:opacity-60">
                <span className="tracking-[0.1em] uppercase" style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.1em' }}>
                  View Lookbook
                </span>
                <span className="text-[18px] transition-transform group-hover:translate-x-1">→</span>
              </button>
            </div>

            {/* Small Image */}
            <div className="aspect-square bg-[#F5F5F3] overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1650464595868-fd12e3047d33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwZWRpdG9yaWFsJTIwYmxhY2slMjB3aGl0ZXxlbnwxfHx8fDE3NzExMzczMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Editorial detail"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
