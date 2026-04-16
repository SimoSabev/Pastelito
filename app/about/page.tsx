import { About } from '@/app/sections/About';

export const metadata = {
  title: 'За Нас | Pastelito',
  description: 'Научете повече за историята и страстта зад Pastelito.',
};

export default function AboutPage() {
  return (
    <div className="pt-24 pb-12 min-h-screen bg-cream">
      <About />
    </div>
  );
}
