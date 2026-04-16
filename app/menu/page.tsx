import { Gallery } from '@/app/sections/Gallery';

export const metadata = {
  title: 'Pastelito',
  description: 'Pastelito — handcrafted pastry, bread and bespoke cakes in Varna.',
};

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-cream">
      <Gallery />
    </div>
  );
}
