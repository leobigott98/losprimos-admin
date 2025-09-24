"use client";

import { Menu } from "@/app/lib/definitions";
import { toggleMenuStatus } from "@/app/lib/actions";
import { useTransition } from "react";

export default function StatusButton({ producto }: { producto: Menu }) {
  const [isPending, startTransition] = useTransition();

  const handleClick = () => {
    startTransition(async () => {
      await toggleMenuStatus(
        producto.menu_id,
        producto.status_valor
      );
    });
  };

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={handleClick}
      className={`rounded-full px-3 py-1 text-sm font-medium transition ${
        isPending
          ? "bg-gray-200 text-gray-800"
          : producto.status_valor == 1
          ? "bg-green-200 text-green-800 hover:bg-green-300"
          : "bg-red-200 text-red-800 hover:bg-red-300"
      }`}
    >
      {isPending? "Procesando... " : producto.status_valor == 1 ? "Disponible" : "Agotado"}
    </button>
  );
}
