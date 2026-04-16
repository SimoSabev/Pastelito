import { Hero } from './sections/Hero';
import { Signature } from './sections/Signature';
import { Gallery } from './sections/Gallery';
import { Process } from './sections/Process';
import { Testimonials } from './sections/Testimonials';

export default function Home() {
  return (
    <>
      <Hero />
      <Signature />
      <Gallery />
      <Process />
      <Testimonials />
    </>
  );
}
