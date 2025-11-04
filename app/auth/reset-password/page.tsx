// app/auth/reset-password/page.tsx
"use client";

import { Suspense } from "react";
import ResetPasswordClient from "../../ui/auth/reset-password-client";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="text-center p-8">Cargando...</div>}>
      <ResetPasswordClient />
    </Suspense>
  );
}

