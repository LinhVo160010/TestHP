import type { DefaultSession, DefaultJWT } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      membershipTier: 'bronze' | 'silver' | 'gold';
    } & DefaultSession['user'];
  }

  interface User {
    id: string;
    membershipTier: 'bronze' | 'silver' | 'gold';
  }
}

declare module 'next-auth/jwt' {
  interface JWT extends DefaultJWT {
    id: string;
    membershipTier: 'bronze' | 'silver' | 'gold';
  }
}
