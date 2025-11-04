// app/auth/forgot-password/page.tsx
"use client";

import { useActionState } from "react";
import { requestPasswordReset } from "@/app/lib/actions";
import { ExclamationCircleIcon } from "@heroicons/react/24/outline";
import { ArrowRightIcon, ArrowLeftIcon } from "@heroicons/react/20/solid";
import { Button } from "@/app/ui/button";
import { useState } from "react";
import Logo from "@/app/ui/logo";
import { useRouter } from "next/navigation";

export default function ForgotPasswordPage() {
  const [done, setDone] = useState(false);
  const router = useRouter();
  const [error, formAction, pending] = useActionState(
    async (prev: string | undefined, fd: FormData) => {
      const res = await requestPasswordReset(prev, fd);
      if (!res) setDone(true);
      return res;
    },
    undefined
  );

  return (
    <main className="flex items-center justify-center md:h-screen">
      <div className="relative mx-auto w-full max-w-[400px] p-4 space-y-3">
        <Logo />
        <h1 className="text-2xl">Recuperar contraseña</h1>
        {done ? (
          <p className="text-sm text-gray-700">
            Si el correo existe, hemos enviado un enlace para restablecer la
            contraseña. Revisa tu bandeja de entrada y spam.
          </p>
        ) : (
          <form action={formAction} className="space-y-3">
            <label className="block text-xs font-medium text-gray-900">
              Email
            </label>
            <input
              className="block w-full rounded-md border border-gray-200 py-2 px-3 text-sm"
              type="email"
              name="email"
              required
              placeholder="tu@correo.com"
            />
            <Button className="w-full" aria-disabled={pending}>
              Enviar enlace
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
        <Button
          type="button"
          onClick={() => router.push("/auth/sign-in")}
          className="mt-4 w-full bg-yellow-500 hover:bg-yellow-400 active:bg-yellow-600"
          aria-disabled={pending}
        >
          Regresar
          <ArrowLeftIcon className="ml-auto h-5 w-5 text-gray-50" />
        </Button>
      </div>
    </main>
  );
}
