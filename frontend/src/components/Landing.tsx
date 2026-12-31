import { useEffect, useState } from "react";
import "./styles/Landing.css";
import { config } from "../config";
import { lenis } from "./Navbar";

const BUILD_ITEMS = config.developer.whatIBuild;

const Landing = () => {
  const nameParts = config.developer.fullName.split(" ");
  const firstName = nameParts[0] || config.developer.name;
  const lastName = nameParts.slice(1).join(" ") || "";

  const [itemIndex, setItemIndex] = useState(0);
  const [animClass, setAnimClass] = useState<"slide-in" | "slide-out">("slide-in");

  useEffect(() => {
    const displayDuration = 2800;
    const transitionDuration = 450;
    let switchTimer: ReturnType<typeof setTimeout> | undefined;

    const interval = setInterval(() => {
      setAnimClass("slide-out");

      switchTimer = setTimeout(() => {
        setItemIndex((prev) => (prev + 1) % BUILD_ITEMS.length);
        setAnimClass("slide-in");
      }, transitionDuration);
    }, displayDuration + transitionDuration);

    return () => {
      clearInterval(interval);
      if (switchTimer) clearTimeout(switchTimer);
    };
  }, []);

  const handleSectionScroll = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
    e.preventDefault();
    const target = document.querySelector(selector) as HTMLElement | null;
    if (!target) return;
    if (window.innerWidth > 768 && lenis) {
      lenis.scrollTo(target, { offset: 0, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="landing-section" id="landingDiv" aria-label="Introduction">
      <div className="landing-container">
        <div className="landing-intro">
          <h2>Hello! I&apos;m</h2>
          <h1>
            {firstName.toUpperCase()}{" "}
            <br />
            {lastName && <span>{lastName.toUpperCase()}</span>}
          </h1>
        </div>
        <div className="landing-info">
          <div className="landing-tagline-prefix">
            <span className="landing-tagline-dot"></span>
            <h3>I build Practical</h3>
          </div>
          <div className="landing-career-wrapper">
            <h2 className="landing-career-h2">
              <span className={`landing-career-text ${animClass}`}>
                {BUILD_ITEMS[itemIndex]}
              </span>
            </h2>
          </div>
          <div className="landing-actions">
            <a
              href="#work"
              onClick={(e) => handleSectionScroll(e, "#work")}
              className="landing-btn landing-btn-primary"
              data-cursor="disable"
            >
              View My Work →
            </a>
            <a
              href="#contact"
              onClick={(e) => handleSectionScroll(e, "#contact")}
              className="landing-btn landing-btn-secondary"
              data-cursor="disable"
            >
              Connect
            </a>
          </div>
        </div>
        <div className="mobile-photo">
          <img
            src="/images/mypicnbg.png"
            alt={config.developer.fullName}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
};

export default Landing;
