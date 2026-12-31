import { useEffect, useRef, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";

import Marquee from "react-fast-marquee";
import { config } from "../config";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);
  const initialFXRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    // Preload initialFX module immediately so there is no delay when loading completes
    import("./utils/initialFX").then((module) => {
      if (module.initialFX) {
        initialFXRef.current = module.initialFX;
      }
    });
  }, []);

  useEffect(() => {
    if (percent < 100) return;

    const outerTimer = setTimeout(() => {
      setLoaded(true);
    }, 50);

    const innerTimer = setTimeout(() => {
      setIsLoaded(true);
    }, 250);

    return () => {
      clearTimeout(outerTimer);
      clearTimeout(innerTimer);
    };
  }, [percent]);

  useEffect(() => {
    if (!isLoaded) return;
    setClicked(true);
    const timer = setTimeout(() => {
      if (initialFXRef.current) {
        initialFXRef.current();
      } else {
        import("./utils/initialFX").then((module) => {
          module.initialFX?.();
        });
      }
      setIsLoading(false);
    }, 250);

    return () => clearTimeout(timer);
  }, [isLoaded, setIsLoading]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <>
      <div className="loading-header">
        <a href="/#" className="loader-title" data-cursor="disable">
          {config.developer.fullName}
        </a>
        <div className={`loaderGame ${clicked && "loader-out"}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div className="loading-screen">
        <div className="loading-marquee">
          <Marquee>
            <span>&nbsp; Applied AI Engineer &nbsp;</span>{" "}
            <span>&nbsp; Full-Stack Web &amp; Mobile &nbsp;</span>
            <span>&nbsp; Python &amp; FastAPI &nbsp;</span>{" "}
            <span>&nbsp; Data Pipelines &amp; Agents &nbsp;</span>
          </Marquee>
        </div>
        <div
          className={`loading-wrap ${clicked && "loading-clicked"}`}
          onMouseMove={(e) => handleMouseMove(e)}
          onClick={() => setIsLoaded(true)}
        >
          <div className="loading-hover"></div>
          <div className={`loading-button ${loaded && "loading-complete"}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{percent}%</span>
                </div>
              </div>
              <div className="loading-box"></div>
            </div>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  let percent: number = 0;
  let isDestroyed = false;

  let interval = setInterval(() => {
    if (isDestroyed) {
      clearInterval(interval);
      return;
    }
    if (percent < 75) {
      const step = Math.floor(Math.random() * 4) + 5;
      percent = Math.min(percent + step, 75);
      setLoading(percent);
    } else if (percent < 95) {
      percent = percent + 2;
      setLoading(percent);
    } else {
      clearInterval(interval);
    }
  }, 25);

  function clear() {
    clearInterval(interval);
    if (!isDestroyed) {
      setLoading(100);
    }
  }

  function destroy() {
    isDestroyed = true;
    clearInterval(interval);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      clearInterval(interval);
      if (isDestroyed) {
        resolve(100);
        return;
      }
      interval = setInterval(() => {
        if (isDestroyed) {
          clearInterval(interval);
          resolve(100);
          return;
        }
        if (percent < 100) {
          percent = Math.min(percent + 10, 100);
          setLoading(percent);
        } else {
          clearInterval(interval);
          resolve(percent);
        }
      }, 10);
    });
  }
  return { loaded, percent, clear, destroy };
};
