import { formatDateToLocal, formatCurrency } from "@/app/lib/utils";
import { fetchFilteredMenu } from "@/app/lib/data";
import StatusButton from "@/app/ui/menu/status-button";

export default async function MenuTable({
  query,
  currentPage,
  category,
  status,
  restaurant
}: {
  query: string;
  currentPage: number;
  category?: string;
  status?: string;
  restaurant?: string
}) {
  const menu = await fetchFilteredMenu(query, currentPage, category, status, restaurant);

  return (
    <div className="mt-6 flow-root">
      <div className="inline-block min-w-full align-middle">
        <div className="rounded-lg bg-gray-50 p-2 md:pt-0">
          <div className="md:hidden">
            {menu?.map((producto) => (
              <div
                key={producto.menu_id}
                className="mb-2 w-full rounded-md bg-white p-4"
              >
                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <div className="mb-2 flex items-center">
                      <p>{producto.menu_producto.length > 50? `${producto.menu_producto.substring(0, 50)}...` : producto.menu_producto}</p>
                    </div>
                    <p className="text-sm text-gray-500">
                      {producto.categoria_nombre}
                    </p>
                  </div>
                  <StatusButton producto={producto}/>
                </div>
                <div className="flex w-full items-center justify-between pt-4">
                  {/* <div> */}
                    <p>
                      {formatCurrency(Number(producto.menu_precio))}
                    </p>
                    <p>
                      {producto.actualizado !== null
                        ? formatDateToLocal(producto.actualizado)
                        : "-"}
                    </p>
                  {/* </div> */}
                  <div className="flex justify-end gap-2">
                    {/* <UpdateInvoice id={invoice.id} />
                    <DeleteInvoice id={invoice.id} /> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <table className="hidden min-w-full text-gray-900 md:table">
            <thead className="rounded-lg text-left text-sm font-normal">
              <tr>
                <th scope="col" className="px-4 py-5 font-medium sm:pl-6">
                  Nombre
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Categoría
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Precio
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Fecha Creación
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Fecha Actualización
                </th>
                <th scope="col" className="px-3 py-5 font-medium">
                  Estatus
                </th>
                <th scope="col" className="relative py-3 pl-6 pr-3">
                  <span className="sr-only">Editar</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {menu?.map((producto) => (
                <tr
                  key={producto.menu_id}
                  className="w-full border-b py-3 text-sm last-of-type:border-none [&:first-child>td:first-child]:rounded-tl-lg [&:first-child>td:last-child]:rounded-tr-lg [&:last-child>td:first-child]:rounded-bl-lg [&:last-child>td:last-child]:rounded-br-lg"
                >
                  <td className="whitespace-nowrap py-3 pl-6 pr-3">
                    <div className="flex items-center gap-3">
                      <p>{producto.menu_producto.length > 50? `${producto.menu_producto.substring(0, 50)}...` : producto.menu_producto}</p>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {producto.categoria_nombre}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {formatCurrency(Number(producto.menu_precio))}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {formatDateToLocal(producto.creado)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    {producto.actualizado !== null
                      ? formatDateToLocal(producto.actualizado)
                      : "-"}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3">
                    <StatusButton producto={producto}/>
                    {/* <form
                      action={async () => {
                        "use server";
                        await toggleFillingAvailability(
                          filling.sabor_id,
                          filling.sabor_disponible
                        );
                      }}
                    >
                      <button
                        type="submit"
                        className={`rounded-full px-3 py-1 text-sm font-medium transition ${
                          filling.sabor_disponible
                            ? "bg-green-200 text-green-800 hover:bg-green-300"
                            : "bg-red-200 text-red-800 hover:bg-red-300"
                        }`}
                      >
                        {filling.sabor_disponible ? "Disponible" : "Agotado"}
                      </button>
                    </form> */}
                  </td>
                  <td className="whitespace-nowrap py-3 pl-6 pr-3">
                    <div className="flex justify-end gap-3">
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}