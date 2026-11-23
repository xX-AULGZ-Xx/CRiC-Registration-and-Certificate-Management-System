'use client';

import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { fetchApi } from '@/lib/api';

let installVerified = false;

export default function InstallGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Skip checking on install page or survey pages
    if (pathname === '/install' || pathname?.startsWith('/surveys')) {
      return;
    }

    if (installVerified) {
      return;
    }

    try {
      if (typeof window !== 'undefined' && sessionStorage.getItem('rcms_is_installed') === '1') {
        installVerified = true;
        return;
      }
    } catch {
      // ignore sessionStorage error
    }

    const checkStatus = async () => {
      try {
        const res = await fetchApi('/api/v1/install/status');
        if (res.success && res.data) {
          if (res.data.is_installed === false) {
            router.replace('/install');
          } else {
            installVerified = true;
            try {
              sessionStorage.setItem('rcms_is_installed', '1');
            } catch {
              // ignore
            }
          }
        }
      } catch {
        // Silently ignore network error
      }
    };

    checkStatus();
  }, [pathname, router]);

  return <>{children}</>;
}
