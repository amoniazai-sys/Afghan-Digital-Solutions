import Hero from '@/components/sections/Hero';
import TrustedBy from '@/components/sections/TrustedBy';
import Statistics from '@/components/sections/Statistics';
import FeaturedProjects from '@/components/sections/FeaturedProjects';
import Services from '@/components/sections/Services';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import Process from '@/components/sections/Process';
import About from '@/components/sections/About';
import Testimonials from '@/components/sections/Testimonials';
import Pricing from '@/components/sections/Pricing';
import Blog from '@/components/sections/Blog';
import FAQ from '@/components/sections/FAQ';
import FinalCTA from '@/components/sections/FinalCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Statistics />
      <FeaturedProjects />
      <Services />
      <WhyChooseUs />
      <Process />
      <About />
      <Testimonials />
      <Pricing />
      <Blog />
      <FAQ />
      <FinalCTA />
    </>
  );
}
