import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Админ панел | Пастелито CRM',
  description: 'Управление на поръчки',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {children}
    </div>
  );
}