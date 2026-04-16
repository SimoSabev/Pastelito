import { Gallery } from '@/app/sections/Gallery';

export const metadata = {
  title: 'Меню | Pastelito',
  description: 'Разгледайте нашето вкусно меню от торти, еклери и специални десерти.',
};

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-cream">
      <Gallery />
    </div>
  );
}
