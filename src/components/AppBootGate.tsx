import { useEffect, useState, type ReactNode } from 'react';
import { useServices } from '../context/ServicesContext';

const MIN_VISIBLE_MS = 280;
const MAX_VISIBLE_MS = 4000;
const FADE_MS = 280;

function dismissBootSplash() {
  const splash = document.getElementById('boot-splash');
  if (!splash) return;

  splash.classList.add('is-hiding');
  splash.setAttribute('aria-busy', 'false');

  window.setTimeout(() => {
    splash.remove();
    document.getElementById('boot-splash-style')?.remove();
  }, FADE_MS);
}

/**
 * Branded splash during JS boot and until service categories resolve,
 * so seed Lucide icons never flash before real uploaded icons/images.
 */
export function AppBootGate({ children }: { children: ReactNode }) {
  const { loading: servicesLoading } = useServices();
  const [bootStartedAt] = useState(() => performance.now());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;

    let cancelled = false;

    const finish = () => {
      if (cancelled || ready) return;
      dismissBootSplash();
      setReady(true);
    };

    // Keep splash up until services finish (or hard max), and never shorter than MIN.
    if (servicesLoading) {
      const maxTimer = window.setTimeout(finish, MAX_VISIBLE_MS);
      return () => {
        cancelled = true;
        window.clearTimeout(maxTimer);
      };
    }

    const elapsed = performance.now() - bootStartedAt;
    const wait = Math.max(0, MIN_VISIBLE_MS - elapsed);
    const minTimer = window.setTimeout(() => {
      window.requestAnimationFrame(finish);
    }, wait);
    const maxTimer = window.setTimeout(finish, Math.max(0, MAX_VISIBLE_MS - elapsed));

    return () => {
      cancelled = true;
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
    };
  }, [bootStartedAt, ready, servicesLoading]);

  return children;
}
