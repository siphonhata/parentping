'use client';

import { useState, useEffect } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIOSPrompt, setShowIOSPrompt] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Check if already installed (standalone mode)
    if (window.matchMedia('(display-mode: standalone)').matches) return;

    // Android / Chrome: capture the beforeinstallprompt event
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);

    // iOS: detect Safari on iPhone/iPad
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !('MSStream' in window);
    const isInStandalone = ('standalone' in navigator) && (navigator as unknown as { standalone: boolean }).standalone;
    if (isIOS && !isInStandalone) {
      setShowIOSPrompt(true);
    }

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  const handleDismiss = () => {
    setDismissed(true);
    setDeferredPrompt(null);
    setShowIOSPrompt(false);
  };

  // Nothing to show
  if (dismissed) return null;
  if (!deferredPrompt && !showIOSPrompt) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 animate-slide-up sm:left-auto sm:right-4 sm:max-w-sm">
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-5">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 bg-blue-700 rounded-xl flex items-center justify-center text-white text-lg font-extrabold shrink-0">
            PP
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-bold text-gray-900">Install ParentPing</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              {showIOSPrompt
                ? 'Tap the Share button, then "Add to Home Screen" to install this app.'
                : 'Add to your home screen for quick access — works offline too.'}
            </p>
          </div>
          <button
            onClick={handleDismiss}
            className="text-gray-400 hover:text-gray-600 text-lg leading-none shrink-0"
            aria-label="Dismiss"
          >
            &times;
          </button>
        </div>

        {/* Android / Chrome install button */}
        {deferredPrompt && (
          <button
            onClick={handleInstall}
            className="mt-4 w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded-xl transition-colors text-sm"
          >
            Install App
          </button>
        )}

        {/* iOS instructions */}
        {showIOSPrompt && !deferredPrompt && (
          <div className="mt-4 bg-gray-50 rounded-xl p-3 space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <span className="w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold shrink-0">1</span>
              <span>Tap the <strong>Share</strong> button <span className="inline-block text-blue-600">(&#x2191;)</span> at the bottom of Safari</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <span className="w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold shrink-0">2</span>
              <span>Scroll down and tap <strong>&quot;Add to Home Screen&quot;</strong></span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <span className="w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold shrink-0">3</span>
              <span>Tap <strong>&quot;Add&quot;</strong> to install</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
