import type { AuthUser } from '@/types/domain';

declare module '@inertiajs/core' {
  interface PageProps {
    auth?: {
      user?: AuthUser | null;
    };
  }
}
