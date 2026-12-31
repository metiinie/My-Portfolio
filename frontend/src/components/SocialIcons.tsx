import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { useEffect } from "react";
import { config } from "../config";

const SocialIcons = () => {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 900px) and (pointer: fine)");
    if (!mediaQuery.matches) return;

    const social = document.getElementById("social");
    if (!social) return;

    const rafIds: number[] = [];
    const mouseHandlers: Array<(e: MouseEvent) => void> = [];

    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement | null;
      if (!link) return;

      const rect = elem.getBoundingClientRect();
      let mouseX = rect.width / 2;
      let mouseY = rect.height / 2;
      let currentX = 0;
      let currentY = 0;

      const onMouseMove = (e: MouseEvent) => {
        const liveRect = elem.getBoundingClientRect();
        const x = e.clientX - liveRect.left;
        const y = e.clientY - liveRect.top;

        if (x < 40 && x > 10 && y < 40 && y > 5) {
          mouseX = x;
          mouseY = y;
        } else {
          mouseX = liveRect.width / 2;
          mouseY = liveRect.height / 2;
        }
      };

      document.addEventListener("mousemove", onMouseMove);
      mouseHandlers.push(onMouseMove);

      const idx = rafIds.length;
      const trackedUpdate = () => {
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;

        link.style.setProperty("--siLeft", `${currentX}px`);
        link.style.setProperty("--siTop", `${currentY}px`);

        rafIds[idx] = requestAnimationFrame(trackedUpdate);
      };
      rafIds.push(requestAnimationFrame(trackedUpdate));
    });

    return () => {
      rafIds.forEach((id) => cancelAnimationFrame(id));
      mouseHandlers.forEach((fn) => document.removeEventListener("mousemove", fn));
    };
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a
            href={config.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <FaGithub aria-hidden="true" />
          </a>
        </span>
        <span>
          <a
            href={config.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <FaLinkedinIn aria-hidden="true" />
          </a>
        </span>
        <span>
          <a
            href={config.contact.twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (Twitter) profile"
          >
            <FaXTwitter aria-hidden="true" />
          </a>
        </span>
        <span>
          <a
            href={config.contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram profile"
          >
            <FaInstagram aria-hidden="true" />
          </a>
        </span>
      </div>
    </div>
  );
};

export default SocialIcons;
