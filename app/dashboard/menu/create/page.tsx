import Form from '@/app/ui/menu/create-form';
import Breadcrumbs from '@/app/ui/invoices/breadcrumbs';
 
export default async function Page() {
 
  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Menú', href: '/dashboard/menu' },
          {
            label: 'Agregar Producto',
            href: '/dashboard/menu/create',
            active: true,
          },
        ]}
      />
      <Form />
    </main>
  );
}