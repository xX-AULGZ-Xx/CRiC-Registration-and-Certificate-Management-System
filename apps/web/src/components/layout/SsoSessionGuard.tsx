'use client';

import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export default function SsoSessionGuard() {
  const pathname = usePathname();
  const router = useRouter();
  const wasCentralActiveRef = React.useRef<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Skip public external routes like public registration or surveys
    if (
      pathname?.startsWith('/install') ||
      pathname?.startsWith('/surveys/') ||
      pathname?.startsWith('/events/') ||
      pathname === '/auth/callback'
    ) {
      return;
    }

    const isCricDomain = window.location.hostname.includes('cric.ac.th');

    const getCookie = (name: string): string | null => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
      return null;
    };

    const isTokenValid = (token: string): boolean => {
      try {
        const parts = token.split('.');
        if (parts.length !== 3) return false;
        const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
        if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
          return false;
        }
        return true;
      } catch {
        return false;
      }
    };

    let isSyncing = false;

    const syncCentralSessionState = () => {
      // Pause checks when tab is minimized or hidden in background
      if (typeof document !== 'undefined' && document.hidden) return;
      if (isSyncing) return;

      const token = localStorage.getItem('token');
      const hasCricCookie = document.cookie.split(';').some((c) => c.trim().startsWith('cric_logged_in=true'));
      const ssoSessionToken = getCookie('cric_sso_session');

      if (hasCricCookie || (ssoSessionToken && isTokenValid(ssoSessionToken))) {
        wasCentralActiveRef.current = true;
      }

      if (isCricDomain) {
        // CASE 1: RCMS is currently logged in, but Central Session (cric_logged_in) was previously active and now TERMINATED
        if (token && wasCentralActiveRef.current && !hasCricCookie && ssoSessionToken === null) {
          console.warn('[SSO Guard] Central session has been logged out from Panel. Triggering session expired modal...');
          wasCentralActiveRef.current = false;
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          localStorage.removeItem('auth_mode');
          if (pathname !== '/login') {
            window.dispatchEvent(new CustomEvent('cric:session-expired', { detail: { reason: 'central_logout' } }));
          }
          return;
        }

        // CASE 2: RCMS is NOT logged in, but user has an active Central SSO Session from Panel
        const isLoggedOutUrl = window.location.search.includes('logout=1') || window.location.search.includes('expired=1');
        if (!token && ssoSessionToken && isTokenValid(ssoSessionToken) && !isLoggedOutUrl) {
          isSyncing = true;
          console.log('[SSO Guard] Central SSO session found, performing instant auto-login...');
          fetch('/api/v1/auth/sso/sync-session', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sessionToken: ssoSessionToken }),
          })
            .then((res) => res.json())
            .then((data) => {
              if (data.success && data.data?.token) {
                localStorage.setItem('token', data.data.token);
                localStorage.setItem('user', JSON.stringify(data.data.user));
                // Notify Navbar and other components in the app smoothly
                window.dispatchEvent(new CustomEvent('user-updated', { detail: data.data.user }));
                window.dispatchEvent(new CustomEvent('cric:session-updated', { detail: data.data.user }));
                if (pathname === '/login') {
                  router.replace('/dashboard');
                } else {
                  router.refresh();
                }
              }
            })
            .catch(() => {})
            .finally(() => {
              isSyncing = false;
            });
        }
      }
    };

    // Cross-tab broadcast channel for immediate synchronous SLO/SSO
    let channel: BroadcastChannel | null = null;
    try {
      if ('BroadcastChannel' in window) {
        channel = new BroadcastChannel('cric_sso_channel');
        channel.onmessage = (event) => {
          const type = event.data?.type;
          if (type === 'LOGOUT') {
            console.log('[SSO Guard] Received cross-tab LOGOUT broadcast');
            const isLocal = localStorage.getItem('auth_mode') === 'local';
            if (!isLocal) {
              localStorage.removeItem('token');
              localStorage.removeItem('user');
              localStorage.removeItem('auth_mode');
              window.dispatchEvent(new CustomEvent('user-updated', { detail: null }));
              if (pathname !== '/login') {
                window.dispatchEvent(new CustomEvent('cric:session-expired', { detail: { reason: 'central_logout' } }));
              }
            }
          } else if (type === 'LOGIN' || type === 'SSO_LOGIN' || type === 'ROLE_CHANGE') {
            syncCentralSessionState();
            window.dispatchEvent(new CustomEvent('cric:session-updated'));
            router.refresh();
          }
        };
      }
    } catch {}

    // Storage event listener for cross-tab sync fallback
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'cric_sso_logout_event') {
        const isLocal = localStorage.getItem('auth_mode') === 'local';
        if (!isLocal) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          localStorage.removeItem('auth_mode');
          window.dispatchEvent(new CustomEvent('user-updated', { detail: null }));
          if (pathname !== '/login') {
            window.dispatchEvent(new CustomEvent('cric:session-expired', { detail: { reason: 'central_logout' } }));
          }
        }
      } else if (e.key === 'cric_sso_login_event') {
        syncCentralSessionState();
        window.dispatchEvent(new CustomEvent('cric:session-updated'));
        router.refresh();
      }
    };
    window.addEventListener('storage', onStorage);

    // Run check immediately
    syncCentralSessionState();

    // Listen on tab focus and visibility change
    const onFocus = () => syncCentralSessionState();
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        syncCentralSessionState();
      }
    };

    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibilityChange);

    // Smart 4-second heartbeat (only active when tab is visible)
    const interval = setInterval(() => {
      if (!document.hidden) {
        syncCentralSessionState();
      }
    }, 4000);

    return () => {
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('storage', onStorage);
      if (channel) channel.close();
      clearInterval(interval);
    };
  }, [pathname]);

  return null;
}
