import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FaTimes, FaMobileAlt } from "react-icons/fa";

export const PWAInstallPrompt = () => {
  const [showPrompt, setShowPrompt] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      
      // Show prompt if not dismissed before
      const dismissed = localStorage.getItem("pwa-install-dismissed");
      if (!dismissed) {
        setShowPrompt(true);
      }
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === "accepted") {
      setShowPrompt(false);
      localStorage.setItem("pwa-install-dismissed", "true");
    }
    
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    localStorage.setItem("pwa-install-dismissed", "true");
  };

  if (!showPrompt) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm animate-slide-up">
      <Card className="shadow-[var(--shadow-hover)] border-2 border-primary/20">
        <CardHeader className="relative">
          <button
            onClick={handleDismiss}
            className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
            aria-label="Dismiss"
          >
            <FaTimes />
          </button>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-medical-teal to-medical-cyan rounded-lg">
              <FaMobileAlt className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg">Install BrainSA App</CardTitle>
              <CardDescription>Get quick access on any device</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Install our app for a faster, app-like experience with offline access to your wellness resources.
          </p>
          <div className="flex gap-2">
            <Button onClick={handleInstall} variant="medical" className="flex-1">
              Install App
            </Button>
            <Button onClick={handleDismiss} variant="ghost" className="flex-1">
              Not Now
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
