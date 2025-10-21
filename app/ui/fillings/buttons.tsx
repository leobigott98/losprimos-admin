import { PencilIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export function AddFilling() {
  return (
    <Link
      href="/dashboard/fillings/create"
      className="flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      <span className="hidden md:block">Agregar Sabor</span>{' '}
      <PlusIcon className="h-5 md:ml-4" />
    </Link>
  );
}

// Disabled AddDeliveryZone Button
/* export function AddDeliveryZone() {
  return (
    <div
      
      className="flex h-10 items-center rounded-lg bg-gray-300 px-4 text-sm font-medium text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      <span className="hidden md:block">Agregar Zona</span>{' '}
      <PlusIcon className="h-5 md:ml-4" />
    </div>
  );
} */

// Enabled AddDeliveryZone Button
export function AddDeliveryZone() {
  return (
    <Link
      href="/dashboard/delivery/create"
      className="flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      <span className="hidden md:block">Agregar Zona</span>{' '}
      <PlusIcon className="h-5 md:ml-4" />
    </Link>
  );
}

// Disabled AddDeliveryZone Button
export function AddMenu() {
  return (
    <div
      
      className="flex h-10 items-center rounded-lg bg-gray-300 px-4 text-sm font-medium text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      <span className="hidden md:block">Agregar Producto</span>{' '}
      <PlusIcon className="h-5 md:ml-4" />
    </div>
  );
}

// Enable Add Menu Button
/* export function AddMenu() {
  return (
    <Link
      href="/dashboard/menu/create"
      className="flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      <span className="hidden md:block">Agregar Producto</span>{' '}
      <PlusIcon className="h-5 md:ml-4" />
    </Link>
  );
} */

export function UpdateInvoice({ id }: { id: string }) {
  return (
    <Link
      href={`/dashboard/invoices/${id}/edit`}
      className="rounded-md border p-2 hover:bg-gray-100"
    >
      <PencilIcon className="w-5" />
    </Link>
  );
}

/* export function DeleteInvoice({ id }: { id: string }) {
  const deleteInvoiceWithId = deleteInvoice.bind(null, id);

  return (
    <form action={deleteInvoiceWithId}>
      <button type="submit" className="rounded-md border p-2 hover:bg-gray-100">
        <span className="sr-only">Borrar</span>
        <TrashIcon className="w-5" />
      </button>
    </form>
  );
} */
