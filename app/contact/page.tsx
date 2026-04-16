import { Contact } from '@/app/sections/Contact';

export const metadata = {
  title: 'Контакти | Pastelito',
  description: 'Свържете се с нас за поръчки и въпроси.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-cream">
      <Contact />
    </div>
  );
}
