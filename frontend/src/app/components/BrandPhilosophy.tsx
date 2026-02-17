export function BrandPhilosophy() {
  return (
    <section className="py-40 px-8 md:px-12 bg-[#FAFAF8]">
      <div className="max-w-[900px] mx-auto">
        <div className="space-y-12 text-center">
          {/* Decorative Element */}
          <div className="flex justify-center">
            <div className="w-px h-16 bg-black/20" />
          </div>

          {/* Main Heading */}
          <h2 className="text-black leading-[1.3]" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 300, letterSpacing: '0.01em' }}>
            We believe luxury is found in the details — in the quiet confidence of perfect tailoring, the touch of exceptional fabric, and the enduring appeal of timeless design
          </h2>

          {/* Subtext */}
          <p className="text-[#888] max-w-[700px] mx-auto leading-[1.8]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '15px', fontWeight: 300 }}>
            Since our founding, Maison has been dedicated to creating garments that honor heritage craftsmanship while embracing contemporary aesthetics. Every piece is an invitation to experience elegance without excess.
          </p>

          {/* Decorative Element */}
          <div className="flex justify-center pt-8">
            <div className="w-px h-16 bg-black/20" />
          </div>
        </div>

        {/* Philosophy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mt-32">
          <div className="text-center space-y-4">
            <h3 className="text-black" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '24px', fontWeight: 400, letterSpacing: '0.01em' }}>
              Timeless Craft
            </h3>
            <p className="text-[#888] leading-[1.8]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}>
              Each garment is constructed with meticulous attention to detail by master artisans
            </p>
          </div>

          <div className="text-center space-y-4">
            <h3 className="text-black" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '24px', fontWeight: 400, letterSpacing: '0.01em' }}>
              Conscious Materials
            </h3>
            <p className="text-[#888] leading-[1.8]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}>
              We source only the finest sustainable fabrics from ethical suppliers worldwide
            </p>
          </div>

          <div className="text-center space-y-4">
            <h3 className="text-black" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '24px', fontWeight: 400, letterSpacing: '0.01em' }}>
              Enduring Design
            </h3>
            <p className="text-[#888] leading-[1.8]" style={{ fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 300 }}>
              Our collections transcend trends, designed to remain relevant for years to come
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
