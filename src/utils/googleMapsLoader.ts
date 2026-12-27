declare global {
  interface Window {
    google?: typeof google;
    gm_authFailure?: () => void;
    __aerocabMapsLoading?: Promise<typeof google>;
  }
}

export function loadGoogleMaps(apiKey: string): Promise<typeof google> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Google Maps can only load in the browser.'));
  }

  if (window.google?.maps) {
    return Promise.resolve(window.google);
  }

  if (window.__aerocabMapsLoading) {
    return window.__aerocabMapsLoading;
  }

  window.__aerocabMapsLoading = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-aerocab-gmaps="true"]'
    );
    if (existing) {
      existing.addEventListener('load', () => {
        if (window.google?.maps) resolve(window.google);
        else reject(new Error('Google Maps failed to initialize.'));
      });
      existing.addEventListener('error', () =>
        reject(new Error('Failed to load Google Maps script.'))
      );
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
      apiKey
    )}&v=weekly`;
    script.async = true;
    script.defer = true;
    script.dataset.aerocabGmaps = 'true';
    script.onload = () => {
      if (window.google?.maps) resolve(window.google);
      else reject(new Error('Google Maps failed to initialize.'));
    };
    script.onerror = () => {
      window.__aerocabMapsLoading = undefined;
      reject(new Error('Failed to load Google Maps script.'));
    };
    document.head.appendChild(script);
  });

  return window.__aerocabMapsLoading;
}
