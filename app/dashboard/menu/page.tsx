import Pagination from "@/app/ui/pagination";
import Search from "@/app/ui/search";
import { AddMenu } from "@/app/ui/fillings/buttons";
import { lusitana } from "@/app/ui/fonts";
import { InvoicesTableSkeleton } from "@/app/ui/skeletons";
import { Suspense } from "react";
import { fetchMenuPages } from "@/app/lib/data";
import MenuTable from "@/app/ui/menu/table";
import { FilterDropdown } from "@/app/ui/filters";

export default async function Page(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
    restaurant?: string;
    status?: string;
    category?: string;
    dateFrom?: string;
    dateTo?: string;
    price?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || "";
  const category = searchParams?.category || "";
  const status = searchParams?.status || "";
  const restaurant = searchParams?.restaurant || "";
  const currentPage = Number(searchParams?.page) || 1;
  const totalPages = await fetchMenuPages(query, category, status);

  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} text-2xl`}>Menú</h1>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
        <FilterDropdown
          /* title="Menu Filters" */
          fields={[
            {
              type: "select",
              name: "restaurant",
              label: "Restaurante",
              options: ["El Arepazo", "Smash Rico"],
            },
            {
              type: "select",
              name: "status",
              label: "Estatus",
              options: ["Disponible", "Agotado"],
            },
            {
              type: "select",
              name: "category",
              label: "Categoría",
              options: ["Arepas", "Hamburguesas", "Papa", "Nuggets", "Bebidas", "Sabores", "Delivery"],
            },
            /* { type: "dateRange", name: "date", label: "Date Range" },
            {
              type: "slider",
              name: "price",
              label: "Price ≤",
              min: 0,
              max: 100,
            }, */
          ]}
        />
        <Search placeholder="Buscar menú..." />
        <AddMenu />
      </div>
      <Suspense key={query + currentPage} fallback={<InvoicesTableSkeleton />}>
        <MenuTable query={query} currentPage={currentPage} status={status} category={category}/>
      </Suspense>
      <div className="mt-5 flex w-full justify-center">
        <Pagination totalPages={totalPages} />
      </div>
    </div>
  );
}