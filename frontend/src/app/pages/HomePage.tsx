import { Hero } from '../components/Hero';
import { FeaturedCollection } from '../components/FeaturedCollection';
import { EditorialLookbook } from '../components/EditorialLookbook';
import { BrandPhilosophy } from '../components/BrandPhilosophy';
import { TestimonialStrip } from '../components/TestimonialStrip';

export function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedCollection />
      <div id="lookbook">
        <EditorialLookbook />
      </div>
      <BrandPhilosophy />
      <TestimonialStrip />
    </main>
  );
}
