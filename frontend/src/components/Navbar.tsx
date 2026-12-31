import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import Lenis from "lenis";
import "./styles/Navbar.css";
import { config } from "../config";

gsap.registerPlugin(ScrollTrigger);
export let lenis: Lenis | null = null;

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let rafId: number;

    const updateScrollState = (scrollY: number) => {
      setIsScrolled(scrollY > 60);
    };

    const onWindowScroll = () => {
      const currentY =
        window.scrollY ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      updateScrollState(currentY);
    };

    window.addEventListener("scroll", onWindowScroll, { passive: true });
    onWindowScroll();

    if (window.innerWidth > 768) {
      lenis = new Lenis({
        duration: 1.5,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1.5,
        touchMultiplier: 2,
        infinite: false,
      });

      lenis.on("scroll", (e: { scroll: number }) => {
        updateScrollState(e.scroll);
        ScrollTrigger.update();
      });

      lenis.start();

      function raf(time: number) {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      }
      rafId = requestAnimationFrame(raf);
    } else {
      lenis = null;
    }

    const links = document.querySelectorAll(".header ul a");
    const clickHandlers: Array<{ el: HTMLAnchorElement; fn: (e: Event) => void }> = [];

    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      const handler = (e: Event) => {
        e.preventDefault();
        const current = e.currentTarget as HTMLAnchorElement;
        const section = current.getAttribute("data-href") || current.getAttribute("href");
        if (!section) return;
        const target = document.querySelector(section) as HTMLElement | null;
        if (!target) return;

        if (window.innerWidth > 768 && lenis) {
          lenis.scrollTo(target, {
            offset: 0,
            duration: 1.2,
          });
        } else {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      };
      element.addEventListener("click", handler);
      clickHandlers.push({ el: element, fn: handler });
    });

    const handleResize = () => {
      lenis?.resize();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onWindowScroll);
      clickHandlers.forEach(({ el, fn }) => el.removeEventListener("click", fn));
      window.removeEventListener("resize", handleResize);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  const handleScrollTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (window.innerWidth > 768 && lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <header className={`header ${isScrolled ? "header-scrolled" : ""}`}>
        <a
          href="#landingDiv"
          onClick={handleScrollTop}
          className="navbar-title"
          data-cursor="disable"
          aria-label="Scroll to top"
        >
          {config.developer.initials}
        </a>
        <a
          href={`mailto:${config.contact.email}`}
          className="navbar-connect"
          data-cursor="disable"
        >
          {config.contact.email}
        </a>
        <nav aria-label="Primary navigation">
          <ul>
            <li>
              <a data-href="#about" href="#about">
                <HoverLinks text="ABOUT" />
              </a>
            </li>
            <li>
              <a data-href="#work" href="#work">
                <HoverLinks text="WORK" />
              </a>
            </li>
            <li>
              <a data-href="#career" href="#career">
                <HoverLinks text="CAREER" />
              </a>
            </li>
            <li>
              <a data-href="#contact" href="#contact">
                <HoverLinks text="CONTACT" />
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
