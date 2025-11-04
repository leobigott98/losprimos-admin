import type { NextAuthConfig, Session, User } from "next-auth";
import type { JWT } from "next-auth/jwt";
 
export const authConfig = {
  pages: {
    signIn: '/auth/sign-in',
    newUser: '/auth/sign-up'
  },
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async jwt({ token, user }: { token: JWT; user?: User }) {
      // When user logs in, enrich token with id/status
      if (user) {
        token.id = (user as any).id;
        token.status_valor = (user as any).status_valor;
      }
      return token;
    },
    async session({
      session,
      token,
    }: {
      session: Session;
      token: JWT & { id?: string; status_valor?: number };
    }) {
      // Enrich session object with id/status from token
      // @ts-expect-error custom fields
      session.user.id = token.id as string | undefined;
      // @ts-expect-error custom fields
      session.user.status_valor = token.status_valor as number | undefined;
      return session;
    },
    authorized({
      auth,
      request: { nextUrl },
    }: {
      auth: any;
      request: { nextUrl: URL };
    }) {
      const path = nextUrl.pathname;

    // Skip auth for static files
    if (
      path.startsWith('/_next') ||
      path.startsWith('/api') ||
      path.endsWith('.jpg') ||
      path.endsWith('.jpeg') ||
      path.endsWith('.png') ||
      path.endsWith('.webp') ||
      path.endsWith('.ico') ||
      path.endsWith('.svg') ||
      path.endsWith('.js') ||
      path.endsWith('.css')
    ) {
      return true;
    }
    // Auth logic
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = path.startsWith('/dashboard');
      if (isOnDashboard) {
        if (isLoggedIn) return true;
        return false; // Redirect unauthenticated users to login page
      } else if (isLoggedIn) {
        return Response.redirect(new URL('/dashboard', nextUrl));
      }
      return true;
    },
  },
  providers: [], // Add providers with an empty array for now
} satisfies NextAuthConfig;