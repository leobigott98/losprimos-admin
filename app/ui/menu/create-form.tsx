'use client'

import Link from 'next/link';
import {
  TagIcon,
  PencilIcon,
  ExclamationCircleIcon,
  BanknotesIcon
} from '@heroicons/react/24/outline';
import { Button } from '@/app/ui/button';
import { createProduct } from '@/app/lib/actions';
import { useActionState } from 'react';

const categoriasSabores = [
  {
    label: 'arepas',
    value: 1
  },
  {
    label: 'hamburguesas',
    value: 2
  },
  {
    label: 'papas',
    value: 3
  },
  {
    label: 'nuggets',
    value: 4
  },
  {
    label: 'bebidas',
    value: 5
  },
  {
    label: 'sabores',
    value: 6
  },
  {
    label: 'delivery',
    value: 7
  },
]

const restaurantes = [
    {
        label: 'El Arepazo',
        value: 1
    }, 
    {
        label: 'Smash Rico',
        value: 2
    }, 

]

export default function Form() {
  const [message, formAction, isPending] = useActionState(
      createProduct,
      undefined,
    );

  return (
    <form action={formAction}>
      <div className="rounded-md bg-gray-50 p-4 md:p-6">

        {/* Restaurant */}
        <div className="mb-4">
          <label htmlFor="rest_valor" className="mb-2 block text-sm font-medium">
            Elige un restaurante
          </label>
          <div className="relative">
            <select
              id="rest_valor"
              name="rest_valor"
              className="peer block w-full cursor-pointer rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
              defaultValue=""
            >
              <option value="" disabled>
                Elige un restaurante
              </option>
              {restaurantes.map((restaurante)=>{
                return(
                  <option key={restaurante.value} value={restaurante.value}>
                    {restaurante.label}
                  </option>
                )
              })}
            </select>
            <TagIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500" />
          </div>
        </div>

        {/* Product Category */}
        <div className="mb-4">
          <label htmlFor="categoria_valor" className="mb-2 block text-sm font-medium">
            Elige una categoría
          </label>
          <div className="relative">
            <select
              id="categoria_valor"
              name="categoria_valor"
              className="peer block w-full cursor-pointer rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
              defaultValue=""
            >
              <option value="" disabled>
                Elige una categoría
              </option>
              {categoriasSabores.map((categoria)=>{
                return(
                  <option key={categoria.value} value={categoria.value}>
                    {categoria.label}
                  </option>
                )
              })}
            </select>
            <TagIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500" />
          </div>
        </div>

        {/* Product Name */}
        <div className="mb-4">
          <label htmlFor="menu_producto" className="mb-2 block text-sm font-medium">
            Indica el nombre
          </label>
          <div className="relative mt-2 rounded-md">
            <div className="relative">
              <input
                id="menu_producto"
                name="menu_producto"
                type="text"
                placeholder="Nombre del producto"
                className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
              />
              <PencilIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
            </div>
          </div>
        </div>

        {/* Product Description */}
        <div className="mb-4">
          <label htmlFor="menu_descripcion" className="mb-2 block text-sm font-medium">
            Describe el producto
          </label>
          <div className="relative mt-2 rounded-md">
            <div className="relative">
              <input
                id="menu_descripcion"
                name="menu_descripcion"
                type="text"
                placeholder="Descripción del producto"
                className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
              />
              <PencilIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
            </div>
          </div>
        </div>

        {/* Product Price */}
        <div className="mb-4">
          <label htmlFor="menu_precio" className="mb-2 block text-sm font-medium">
            Indica el precio
          </label>
          <div className="relative mt-2 rounded-md">
            <div className="relative">
              <input
                id="menu_precio"
                name="menu_precio"
                type="text"
                placeholder="Precio del producto"
                className="peer block w-full rounded-md border border-gray-200 py-2 pl-10 text-sm outline-2 placeholder:text-gray-500"
              />
              <BanknotesIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
            </div>
          </div>
        </div>
        <div
          className="flex h-8 items-end space-x-1"
          aria-live="polite"
          aria-atomic="true"
        >
          {message && (
            <>
              <ExclamationCircleIcon className="h-5 w-5 text-green-500" />
              <p className="text-sm text-green-500">{message}</p>
            </>
          )}
      </div>
      </div>
      <div className="mt-6 flex justify-end gap-4">
        <Link
          href="/dashboard/menu"
          className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
        >
          Cancelar
        </Link>
        <Button type="submit">Agregar Producto</Button>
      </div>
    </form>
  );
}