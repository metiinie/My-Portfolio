import { PropsWithChildren, useCallback, useEffect, useState } from "react";
import Loading from "../components/Loading";
import { decryptFile } from "../components/Character/utils/decrypt";
import { LoadingContext, LoadingType } from "./LoadingContext";

const SESSION_LOADED_KEY = "portfolio_intro_seen";

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  const [isLoading, setIsLoadingState] = useState(() => {
    if (window.innerWidth <= 1024) return false;
    try {
      if (sessionStorage.getItem(SESSION_LOADED_KEY) === "1") return false;
    } catch {
      // Ignore storage access restrictions
    }
    return true;
  });
  const [loading, setLoadingState] = useState(0);

  const setIsLoading = useCallback((state: boolean) => {
    setIsLoadingState(state);
    if (!state) {
      try {
        sessionStorage.setItem(SESSION_LOADED_KEY, "1");
      } catch {
        // Ignore storage access restrictions
      }
    }
  }, []);

  // Ensure loading percentage only ever moves forward (monotonic)
  const setLoading = useCallback((percent: number) => {
    setLoadingState((prev) => Math.max(prev, percent));
  }, []);

  const value: LoadingType = {
    isLoading,
    setIsLoading,
    setLoading,
  };

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflowY = "hidden";
    } else if (document.body.style.overflowY === "hidden") {
      document.body.style.overflowY = "auto";
    }
    return () => {
      if (document.body.style.overflowY === "hidden") {
        document.body.style.overflowY = "";
      }
    };
  }, [isLoading]);

  useEffect(() => {
    if (window.innerWidth <= 1024 || !isLoading) {
      import("../components/utils/initialFX").then((module) => {
        if (module.initialFX) {
          setTimeout(() => {
            module.initialFX();
          }, 50);
        }
      });
    } else {
      // Pre-fetch and decrypt the 3D character in parallel on desktop initial visit
      decryptFile("/models/character.enc", "Character3D#@").catch(() => {});
    }
  }, [isLoading]);

  // Hard fail-safe: guarantee the loading screen never hangs longer than 2.0s
  useEffect(() => {
    if (!isLoading) return;
    const failSafeTimer = setTimeout(() => {
      setLoadingState(100);
      setTimeout(() => {
        import("../components/utils/initialFX").then((module) => {
          module.initialFX?.();
        });
        setIsLoading(false);
      }, 350);
    }, 2000);

    return () => clearTimeout(failSafeTimer);
  }, [isLoading, setIsLoading]);

  return (
    <LoadingContext.Provider value={value}>
      {isLoading && <Loading percent={loading} />}
      <main className="main-body">{children}</main>
    </LoadingContext.Provider>
  );
};
