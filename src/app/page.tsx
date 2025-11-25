import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Services from '@/components/sections/services';
import Collections from '@/components/sections/collections';
import Pricing from '@/components/sections/pricing';
import Testimonials from '@/components/sections/testimonials';
import Partners from '@/components/sections/partners';
import Events from '@/components/sections/events';
import Faq from '@/components/sections/faq';
import Careers from '@/components/sections/careers';
import Contact from '@/components/sections/contact';
import PredictiveAnalysisSection from '@/components/sections/predictive-analysis-section';

export default function Home() {
  return (
    <>
      <Hero />
      <PredictiveAnalysisSection />
      <About />
      <Services />
      <Collections />
      <Pricing />
      <Testimonials />
      <Partners />
      <Events />
      <Faq />
      <Careers />
      <Contact />
    </>
  );
}
