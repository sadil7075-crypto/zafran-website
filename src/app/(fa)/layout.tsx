import type { Viewport } from 'next';
import type { ReactNode } from 'react';
import { Shell } from '@/components/Shell';

export const viewport: Viewport = { themeColor: '#fdf3eb' };

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell lang="fa">{children}</Shell>;
}
