import { Header } from '@/components/layout/Header/Header';
import { Footer } from '@/components/layout/Footer/Footer';
import { Hero } from '@/components/home/Hero/Hero';
import { UseCases } from '@/components/home/UseCases/UseCases';
import { InteractiveDemo } from '@/components/home/InteractiveDemo/InteractiveDemo';
import { Features } from '@/components/home/Features/Features';
import { CTA } from '@/components/home/CTA/CTA';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <UseCases />
        <InteractiveDemo />
        <Features />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
