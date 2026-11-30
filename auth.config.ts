import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const path = nextUrl.pathname;

      const isProtected =
        path === '/meetings/new' ||
        path === '/meetings/deleted' ||
        /^\/meetings\/\d+\/edit$/.test(path);

      if (isProtected) {
        if (isLoggedIn) return true;
        return false; // Redirects unauthenticated visitors to /login
      }

      if (isLoggedIn && path === '/login') {
        return Response.redirect(new URL('/meetings', nextUrl));
      }

      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;