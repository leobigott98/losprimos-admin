// app/auth/reset-password/reset-password-client.tsx
"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { resetPassword } from "@/app/lib/actions";
import { Button } from "@/app/ui/button";
import Logo from "@/app/ui/logo";
import {
  ExclamationCircleIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";

export default function ResetPasswordClient() {
  const sp = useSearchParams();
  const router = useRouter();
  const token = sp.get("token") || "";
  const email = sp.get("email") || "";
  const [ok, setOk] = useState(false);

  const [error, formAction, pending] = useActionState(
    async (prev: string | undefined, fd: FormData) => {
      const res = await resetPassword(prev, fd);
      if (!res) setOk(true);
      return res;
    },
    undefined
  );

  useEffect(() => {
    if (ok) {
      const t = setTimeout(() => router.push("/auth/sign-in"), 1500);
      return () => clearTimeout(t);
    }
  }, [ok, router]);

  return (
    <main className="flex items-center justify-center md:h-screen">
      <div className="relative mx-auto w-full max-w-[400px] p-4 space-y-3">
        <Logo />
        <h1 className="text-2xl">Restablecer contraseña</h1>

        {ok ? (
          <div className="flex items-center gap-2 text-green-600">
            <CheckCircleIcon className="h-5 w-5" />
            <p>Listo. Redirigiendo al inicio de sesión…</p>
          </div>
        ) : (
          <form action={formAction} className="space-y-3">
            <input type="hidden" name="token" value={token} />
            <input type="hidden" name="email" value={email} />

            <label className="block text-xs font-medium text-gray-900">
              Nueva contraseña
            </label>
            <input
              className="block w-full rounded-md border border-gray-200 py-2 px-3 text-sm"
              type="password"
              name="password"
              required
              minLength={6}
              placeholder="********"
            />

            <label className="block text-xs font-medium text-gray-900">
              Confirmar contraseña
            </label>
            <input
              className="block w-full rounded-md border border-gray-200 py-2 px-3 text-sm"
              type="password"
              name="confirm"
              required
              minLength={6}
              placeholder="********"
            />

            <Button className="w-full" aria-disabled={pending}>
              Guardar
            </Button>

            <Button
              type="button"
              onClick={() => router.push("/auth/sign-in")}
              className="mt-4 w-full rounded-md px-4 py-2 text-gray-700 bg-gray-300 hover:bg-gray-200 transition mx-auto active:bg-gray-600"
            >
              Cancelar
              <ArrowRightIcon className="ml-auto h-5 w-5 text-gray-50" />
            </Button>

            {error && (
              <div className="flex items-center gap-2 text-red-600 text-sm">
                <ExclamationCircleIcon className="h-5 w-5" />
                {error}
              </div>
            )}
          </form>
        )}
      </div>
    </main>
  );
}
